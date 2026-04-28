import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Database } from '@/types/database-type'

export async function POST(req: NextRequest) {
  try {
    const { license_key, site_url } = await req.json()

    if (!license_key || !site_url) {
      return NextResponse.json({ error: 'invalid_data', message: 'License key and site URL are required.' }, { status: 400 })
    }

    const supabase = createClient<Database>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    // 1. Check if license exists
    const { data: license, error } = await supabase
      .from('s22_video_player')
      .select('*')
      .eq('license_key', license_key)
      .single()

    if (error || !license) {
      return NextResponse.json({ error: 'invalid_key', message: 'The provided license key was not found.' }, { status: 404 })
    }

    const licenseData = license as any

    // 2. Check if a user/membership exists for this license key
    const { data: membership, error: membershipError } = await supabase
      .from('membership')
      .select('user_id')
      .eq('license_id', licenseData.id)
      .single()

    if (membershipError || !membership) {
        return NextResponse.json({ error: 'invalid_user', message: 'No valid user found for this license key.' }, { status: 403 })
    }

    // 3. Verify validity (expire check) and status
    const expiryDate = new Date(licenseData.validity)
    const now = new Date()

    if (expiryDate < now || licenseData.status === 'expired') {
      // Auto-update to expired if not already
      if (licenseData.status === 'active') {
        await supabase
          .from('s22_video_player')
          // @ts-ignore: update parameter type inference fails here
          .update({ status: 'expired' })
          .eq('id', licenseData.id)
      }
      return NextResponse.json({ error: 'expired', message: 'This license has expired.' }, { status: 403 })
    }

    if (licenseData.status === 'suspended') {
       return NextResponse.json({ error: 'suspended', message: 'This license has been suspended.' }, { status: 403 })
    }

    // 4. Update license record with site_url
    await supabase
      .from('s22_video_player')
      // @ts-ignore: update parameter type inference fails here
      .update({ site_url: site_url })
      .eq('id', licenseData.id)

    return NextResponse.json({
      status: 'activated',
      license_key: licenseData.license_key,
      validity: licenseData.validity,
      site_url: site_url,
      message: 'License activated successfully.'
    })

  } catch (err) {
    console.error('License activation error:', err)
    return NextResponse.json({ error: 'server_error', message: 'An internal server error occurred.' }, { status: 500 })
  }
}
