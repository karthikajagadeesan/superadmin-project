import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Database } from '@/types/database-type'

export async function POST(req: NextRequest) {
  try {
    const { license_key } = await req.json()

    if (!license_key) {
      return NextResponse.json({ error: 'invalid_key', message: 'License key is required.' }, { status: 400 })
    }

    // Initialize Supabase with service role key to bypass RLS
    const supabase = createClient<Database>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    // 1. Query the license key
    const { data: license, error } = await supabase
      .from('s22_video_player')
      .select('*')
      .eq('license_key', license_key)
      .single() as any

    if (error || !license) {
      return NextResponse.json({ error: 'invalid_key', message: 'The provided license key was not found.' }, { status: 404 })
    }

    // 2. Check for suspended status
    if (license.status === 'suspended') {
      return NextResponse.json({ error: 'suspended', message: 'This license has been suspended by an administrator.' }, { status: 403 })
    }

    // 3. Check for expiration
    const expiryDate = new Date(license.validity)
    const now = new Date()
    const diffTime = expiryDate.getTime() - now.getTime()
    const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (expiryDate < now) {
      // Auto-update status to expired if it's currently active in the DB
      if (license.status === 'active') {
        await supabase
          .from('s22_video_player')
          .update({ status: 'expired' } as any)
          .eq('id', license.id)
      }

      return NextResponse.json({ 
        status: 'expired', 
        validity: license.validity, 
        days_remaining: 0,
        license_key: license.license_key 
      })
    }

    // 4. Return valid response
    return NextResponse.json({
      status: 'valid',
      validity: license.validity,
      days_remaining: daysRemaining,
      license_key: license.license_key,
      layout: (license as any).layout || 1
    })

  } catch (err) {
    console.error('License validation error:', err)
    return NextResponse.json({ error: 'server_error', message: 'An internal server error occurred.' }, { status: 500 })
  }
}
