'use client'

import { Suspense, useEffect, useState } from 'react'
import WPLayout from '@/components/wordpress-UI'
import { MOCK_LAYOUT1_ENTRIES } from '@/components/wordpress-UI/mockData'
import { useSearchParams } from 'next/navigation'

function WordPressUIContent() {
  const searchParams = useSearchParams()
  const isEmbed     = searchParams.get('embed') === '1'
  const licenseKey  = searchParams.get('key')
  const defaultLayout = (parseInt(searchParams.get('layout') ?? '1') || 1) as 1 | 2 | 3 | 4

  const [layoutParam, setLayoutParam] = useState<1 | 2 | 3 | 4>(defaultLayout)
  const [loading, setLoading]         = useState(!!licenseKey)
  const [error, setError]             = useState<string | null>(null)

  useEffect(() => {
    if (!licenseKey) return

    async function validateLicense() {
      try {
        setLoading(true)
        const res = await fetch('/api/license/validate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ license_key: licenseKey })
        })

        const data = await res.json()
        if (data.status === 'valid') {
          setLayoutParam(data.layout as 1 | 2 | 3 | 4)
        } else {
          setError(data.message || 'Invalid license key.')
        }
      } catch (err) {
        console.error('Validation error:', err)
        setError('Failed to validate license.')
      } finally {
        setLoading(false)
      }
    }

    validateLicense()
  }, [licenseKey])

  // Replace with Supabase query when ready
  const entries = MOCK_LAYOUT1_ENTRIES.map(e => ({ ...e, layout: layoutParam }))

  if (loading) {
     return (
       <div className="flex items-center justify-center min-h-[400px]">
         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
         <span className="ml-3 text-muted-foreground">Validating license...</span>
       </div>
     )
  }

  if (error) {
     return (
       <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-6">
         <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
           <h3 className="font-bold">License Error</h3>
           <p className="mt-1">{error}</p>
         </div>
       </div>
     )
  }

  return (
    <div className={isEmbed ? '' : 'px-6 py-8'}>
      {!isEmbed && (
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">WordPress UI Preview</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Preview the S22 Grid Video plugin UI as it appears on the WordPress frontend.
          </p>
          <div className="flex gap-2 mt-4">
            {([1, 2, 3, 4] as const).map(l => (
              <button
                key={l}
                onClick={() => setLayoutParam(l)}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                  layoutParam === l
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background text-foreground border-input hover:border-primary'
                }`}
              >
                Layout {l}
              </button>
            ))}
          </div>
        </div>
      )}

      <Suspense fallback={<div className="text-muted-foreground italic">Loading grid…</div>}>
        <WPLayout entries={entries} />
      </Suspense>
    </div>
  )
}

export default function WordPressUIPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading preview...</div>}>
      <WordPressUIContent />
    </Suspense>
  )
}
