'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateLicenseLayout(licenseId: string, layout: number) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('s22_video_player')
    .update({ layout } as any)
    .eq('id', licenseId)

  if (error) {
    console.error('Update layout error:', error)
    return { error: error.message }
  }

  revalidatePath('/plugin/layouts')
  return { success: true }
}

export async function activateLicense(payload: { name: string, email: string, license_key: string }) {
  const supabase = await createClient()

  // In a real app, you would validate the key against a remote server here.
  const { error } = await supabase
    .from('s22_video_player')
    .upsert({
      license_key: payload.license_key,
      status: 'active',
      validity: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 1 year
      version: '1.0.0',
    } as any)

  if (error) {
    console.error('License activation error:', error)
    return { error: error.message }
  }

  revalidatePath('/plugin/licenses')
  return { success: true }
}
