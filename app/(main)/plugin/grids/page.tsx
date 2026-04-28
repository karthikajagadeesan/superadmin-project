import React from 'react'
import GridTable from "@/components/plugin/GridTable"
import { getGridGroups } from "@/app/actions/grid-actions"
import { Button } from "@/components/ui/button"
import { Plus } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function GridsListingPage() {
  const { data: grids = [], error } = await getGridGroups()

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">WordPress Grids</h2>
          <p className="text-muted-foreground text-sm mt-1">Manage and create video testimonial grids for your WordPress site.</p>
        </div>
        <Link href="/plugin/grids/new">
          <Button className="font-bold gap-2 shadow-lg hover:shadow-xl transition-all bg-primary hover:bg-primary/90">
            <Plus className="h-4 w-4" /> Add New Grid
          </Button>
        </Link>
      </div>

      {error ? (
        <div className="p-4 bg-destructive/10 text-destructive rounded-lg border border-destructive/20 text-center">
           <h3 className="font-bold">Error loading grids</h3>
           <p className="text-sm">{error}</p>
        </div>
      ) : (
        <GridTable initialGrids={grids} />
      )}
    </div>
  )
}
