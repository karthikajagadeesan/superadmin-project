'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { S22GridData } from '@/types/database-type'

export type GridSummary = {
  foring_id: string
  s_title: string
  s_cont: string | null
  created_at: string
  entry_count: number
}

/**
 * Get all grid groups (summarized)
 */
export async function getGridGroups() {
  const supabase = await createClient()

  // In a real scenario with complex grouping, we might use a view or a custom RPC.
  // For now, we'll fetch everything and group in JS or use a clever select if possible.
  // Since Supabase doesn't support GROUP BY directly in the simple API:
  const { data, error } = await supabase
    .from('s22_grid_data')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('getGridGroups error:', error)
    return { error: error.message }
  }

  // Manual grouping by foring_id
  const groups: Record<string, GridSummary> = {}
  data.forEach((entry) => {
    if (!groups[entry.foring_id]) {
      groups[entry.foring_id] = {
        foring_id: entry.foring_id,
        s_title: entry.s_title,
        s_cont: entry.s_cont,
        created_at: entry.created_at,
        entry_count: 0
      }
    }
    groups[entry.foring_id].entry_count++
  })

  return { data: Object.values(groups) }
}

/**
 * Get all entries for a specific grid group
 */
export async function getGridEntries(foringId: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('s22_grid_data')
    .select('*')
    .eq('foring_id', foringId)
    .order('c_order', { ascending: true })

  if (error) {
    console.error('getGridEntries error:', error)
    return { error: error.message }
  }

  return { data }
}

/**
 * Save/Update a grid group
 * Following the PHP logic: delete existing and insert new entries
 */
export async function saveGrid(foringId: string | null, gridMeta: { s_title: string, s_cont: string, layout: number }, entries: Omit<S22GridData, 'id' | 'created_at' | 'foring_id' | 's_title' | 's_cont' | 'layout'>[]) {
  const supabase = await createClient()
  const finalForingId = foringId || `grid-${Date.now()}`

  // 1. Delete existing if any
  if (foringId) {
    const { error: delError } = await supabase
      .from('s22_grid_data')
      .delete()
      .eq('foring_id', foringId)
    
    if (delError) return { error: delError.message }
  }

  // 2. Prepare payload
  const rowsToInsert = entries.map(entry => ({
    ...entry,
    foring_id: finalForingId,
    s_title: gridMeta.s_title,
    s_cont: gridMeta.s_cont,
    layout: gridMeta.layout,
  }))

  // 3. Insert new rows
  const { error: insError } = await supabase
    .from('s22_grid_data')
    .insert(rowsToInsert)

  if (insError) return { error: insError.message }

  revalidatePath('/plugin/overview')
  revalidatePath('/plugin/grids')
  return { success: true, foringId: finalForingId }
}

/**
 * Delete an entire grid group
 */
export async function deleteGrid(foringId: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('s22_grid_data')
    .delete()
    .eq('foring_id', foringId)

  if (error) {
    console.error('deleteGrid error:', error)
    return { error: error.message }
  }

  revalidatePath('/plugin/grids')
  return { success: true }
}
