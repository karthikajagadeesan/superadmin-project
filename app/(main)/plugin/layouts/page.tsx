'use client'

import React, { Suspense, useEffect, useState } from 'react'
import WPLayout from '@/components/wordpress-UI'
import { MOCK_LAYOUT1_ENTRIES } from '@/components/wordpress-UI/mockData'
import { useSearchParams } from 'next/navigation'
import { updateLicenseLayout } from "@/app/actions/license-actions"
import { toast } from "sonner"
import { createClient } from "@/lib/supabase/client"

function LayoutsContent() {
  const searchParams = useSearchParams()
  const [layoutParam, setLayoutParam] = useState<1 | 2 | 3 | 4>(1)
  const [licenseId, setLicenseId]         = useState<string | null>(null)
  const [loading, setLoading]             = useState(true)
  const [updating, setUpdating]           = useState(false)

  useEffect(() => {
    async function fetchFirstLicense() {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from('s22_video_player')
          .select('id, layout')
          .limit(1)
          .single()

        if (data) {
          const license = data as any
          setLicenseId(license.id)
          setLayoutParam((license.layout as 1 | 2 | 3 | 4) || 1)
        }
      } catch (err) {
        console.error('Fetch error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchFirstLicense()
  }, [])

  const handleSelectLayout = async (layoutId: number) => {
    if (!licenseId) {
      // If no license in DB yet, just update local preview for demo
      setLayoutParam(layoutId as 1 | 2 | 3 | 4)
      return
    }

    try {
      setUpdating(true)
      const result = await updateLicenseLayout(licenseId, layoutId)
      if (result.success) {
        setLayoutParam(layoutId as 1 | 2 | 3 | 4)
        toast.success(`Layout ${layoutId} activated and saved!`)
      } else {
        toast.error(result.error || "Failed to update layout.")
      }
    } catch (err) {
      toast.error("An unexpected error occurred.")
    } finally {
      setUpdating(false)
    }
  }

  // Replace with Supabase query when ready
  const entries = MOCK_LAYOUT1_ENTRIES.map(e => ({ ...e, layout: layoutParam }))

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                 <span className="ml-3 text-muted-foreground">Loading layouts...</span>
      </div>
    )
  }

  return (
    <div className="px-2 py-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Layout Selection</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Choose the visual style for your video grid. This layout will be applied to your WordPress site.
        </p>
        
        <div className="flex flex-wrap gap-3 mt-6">
          {([1, 2, 3, 4] as const).map(l => (
            <button
              key={l}
              onClick={() => handleSelectLayout(l)}
              disabled={updating}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold border transition-all duration-200 ${
                layoutParam === l
                  ? 'bg-primary text-primary-foreground border-primary shadow-md transform scale-105'
                  : 'bg-background text-foreground border-input hover:border-primary/50'
              } ${updating ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              Layout {l}
              {layoutParam === l && updating && <span className="ml-2 animate-pulse">...</span>}
            </button>
          ))}
        </div>
      </div>

      <div >
        <div className="absolute top-4 right-4 z-10">
           {/* <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
             Live Preview
           </span> */}
        </div>
        <Suspense fallback={<div className="text-muted-foreground italic p-8 text-center uppercase tracking-widest text-xs">Initializing Layout {layoutParam}...</div>}>
          <WPLayout entries={entries} />
        </Suspense>
      </div>
    </div>
  )
}

export default function LayoutsPage() {
  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      <Suspense fallback={<div className="flex items-center justify-center min-h-[400px]">Loading layout engine...</div>}>
        <LayoutsContent />
      </Suspense>
    </div>
  )
}
