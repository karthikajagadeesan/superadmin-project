import React from 'react'
import GridForm from "@/components/plugin/GridForm"
import { getGridEntries } from "@/app/actions/grid-actions"
import { notFound } from "next/navigation"

interface EditGridPageProps {
  params: Promise<{ id: string }>
}

export default async function EditGridPage({ params }: EditGridPageProps) {
  const { id } = await params
  const { data: entries, error } = await getGridEntries(id)

  if (error || !entries || entries.length === 0) {
    return notFound()
  }

  const initialData = {
    foring_id: id,
    s_title: entries[0].s_title,
    s_cont: entries[0].s_cont || "",
    layout: entries[0].layout,
    entries
  }

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      <GridForm initialData={initialData} />
    </div>
  )
}
