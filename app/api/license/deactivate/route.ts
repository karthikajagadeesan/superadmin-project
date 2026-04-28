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

    // 1. Check if license exist
    const { data: license, error } = await supabase
      .from('s22_video_player')
      .select('*')
      .eq('license_key', license_key)
      .single()

    if (error || !license) {
      return NextResponse.json({ error: 'not_found', message: 'The provided license key was not found.' }, { status: 404 })
    }

    // 2. Clear site_url if it matches
    // (In a multi-site system, we would remove it from a list or separate table)
    // For now, if the provided site_url matches the site_url in the record, clear it.
    
    // Check if the site_url matches
    if ((license as any).site_url === site_url) {
      await supabase
        .from('s22_video_player')
        .update({ site_url: null } as any)
        .eq('id', license.id)
    }

    return NextResponse.json({
      status: 'deactivated',
      license_key: license.license_key
    })

  } catch (err) {
    console.error('License deactivation error:', err)
    return NextResponse.json({ error: 'server_error', message: 'An internal server error occurred.' }, { status: 500 })
  }
}
