import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2025-01-27-ac',
})

export async function POST(req: NextRequest) {
    try {
        const { email, plan, user_id } = await req.json()

        if (!email || !plan) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
        }

        const prices: Record<string, number> = {
            standard: 9900,
            pro: 19900,
            enterprise: 49900
        }

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            customer_email: email,
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: `S22 Video Player - ${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan`,
                        },
                        unit_amount: prices[plan] || 9900,
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `${process.env.NEXT_PUBLIC_APP_URL}/plugin/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/plugin/overview`,
            metadata: {
                user_id: user_id || null,
                plan: plan
            }
        })

        return NextResponse.json({ checkout_url: session.url })

    } catch (err: any) {
        console.error('Checkout error:', err)
        return NextResponse.json({ error: err.message }, { status: 500 })
    }
}
