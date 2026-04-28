import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Database } from '@/types/database-type'
import Stripe from 'stripe'
import nodemailer from 'nodemailer'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2025-01-27-ac', // Use latest or appropriate version
})

export async function POST(req: NextRequest) {
    const body = await req.text()
    const signature = req.headers.get('stripe-signature')!

    let event: Stripe.Event

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        )
    } catch (err: any) {
        console.error(`Webhook Error: ${err.message}`)
        return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 })
    }

    const supabase = createClient<Database>(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    // Handle the event
    if (event.type === 'checkout.session.completed') {
        const session = event.data.object as Stripe.Checkout.Session
        const email = session.customer_details?.email
        const user_id = session.metadata?.user_id // Assuming user_id passed in metadata
        const plan = session.metadata?.plan || 'standard'

        // 1. Generate License Key
        const generateKey = () => {
            const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
            const segment = () => Array.from({length: 4}, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('')
            return `${process.env.LICENSE_KEY_PREFIX || 'S22'}-${segment()}-${segment()}-${segment()}-${segment()}`
        }
        const license_key = generateKey()

        // 2. Insert into s22_video_player
        const validityDays = parseInt(process.env.LICENSE_VALIDITY_DAYS || '365')
        const validityDate = new Date()
        validityDate.setDate(validityDate.getDate() + validityDays)

        const { data: license, error: licenseErr } = await supabase
            .from('s22_video_player')
            .insert({
                license_key,
                validity: validityDate.toISOString(),
                status: 'active',
                version: '1.0.0'
            })
            .select()
            .single()

        if (licenseErr) {
            console.error('License creation error:', licenseErr)
            return NextResponse.json({ error: 'License creation failed' }, { status: 500 })
        }

        // 3. Insert into stripe_details
        await supabase.from('stripe_details').insert({
            user_id: user_id || null,
            license_id: license.id,
            stripe_payment_id: session.payment_intent as string,
            stripe_customer_id: session.customer as string,
            stripe_session_id: session.id,
            amount_total: session.amount_total || 0,
            currency: session.currency || 'usd',
            payment_status: 'succeeded',
            payment_method: 'card', 
            metadata: session.metadata as any
        })

        // 4. Insert into membership if user_id present
        if (user_id) {
            await supabase.from('membership').insert({
                user_id: user_id,
                license_id: license.id,
                plan: plan as any,
                is_active: true
            })
        }

        // 5. Email the license key
        if (email) {
            try {
                const transporter = nodemailer.createTransport({
                    host: process.env.SMTP_HOST,
                    port: parseInt(process.env.SMTP_PORT || '587'),
                    auth: {
                        user: process.env.SMTP_USER,
                        pass: process.env.SMTP_PASS,
                    },
                })

                await transporter.sendMail({
                    from: process.env.EMAIL_FROM,
                    to: email,
                    subject: 'Your S22 Video Player License Key',
                    text: `Thank you for your purchase! Your license key is: ${license_key}.`,
                    html: `<p>Thank you for your purchase!</p><p>Your license key is: <strong>${license_key}</strong></p>`,
                })
            } catch (emailErr) {
                console.error('Email sending failed:', emailErr)
            }
        }
    } else if (event.type === 'payment_intent.succeeded') {
        const intent = event.data.object as Stripe.PaymentIntent
        await supabase
            .from('stripe_details')
            .update({ payment_status: 'succeeded' })
            .eq('stripe_payment_id', intent.id)
    } else if (event.type === 'charge.refunded') {
        const charge = event.data.object as Stripe.Charge
        // Update payment status and suspend license
        const { data: stripeDetail } = await supabase
            .from('stripe_details')
            .update({ payment_status: 'refunded' })
            .eq('stripe_payment_id', charge.payment_intent as string)
            .select()
            .single()
        
        if (stripeDetail?.license_id) {
            await supabase
                .from('s22_video_player')
                .update({ status: 'suspended' })
                .eq('id', stripeDetail.license_id)
        }
    }

    return NextResponse.json({ received: true })
}
