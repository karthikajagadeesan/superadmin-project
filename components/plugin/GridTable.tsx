'use client'

import React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { MoreHorizontal, Pencil, Trash2, Copy, ExternalLink } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { GridSummary, deleteGrid } from "@/app/actions/grid-actions"
import Link from 'next/link'
import { toast } from "sonner"

interface GridTableProps {
  initialGrids: GridSummary[]
}

export default function GridTable({ initialGrids }: GridTableProps) {
  const [grids, setGrids] = React.useState(initialGrids)

  const handleDelete = async (foringId: string) => {
    if (!confirm("Are you sure you want to delete this grid group?")) return

    const result = await deleteGrid(foringId)
    if (result.success) {
      setGrids(prev => prev.filter(g => g.foring_id !== foringId))
      toast.success("Grid deleted successfully")
    } else {
      toast.error(result.error || "Failed to delete grid")
    }
  }

  const copyShortcode = (id: string) => {
    const shortcode = `[s22_shortcode id="${id}"]`
    navigator.clipboard.writeText(shortcode)
    toast.success("Shortcode copied to clipboard")
  }

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-[200px]">Title</TableHead>
            <TableHead className="max-w-[300px]">Content Preview</TableHead>
            <TableHead>Shortcode</TableHead>
            <TableHead>Entries</TableHead>
            <TableHead className="text-right pr-6">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {grids.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-8 text-muted-foreground italic">
                No grids found. Click "Add New" to create one.
              </TableCell>
            </TableRow>
          ) : (
            grids.map((grid) => (
              <TableRow key={grid.foring_id} className="hover:bg-muted/30 group">
                <TableCell className="font-semibold text-foreground">{grid.s_title}</TableCell>
                <TableCell className="text-sm text-muted-foreground truncate max-w-[300px]">
                  {grid.s_cont || "No description provided."}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 font-mono text-xs bg-muted/50 p-2 rounded border border-border group-hover:bg-muted transition-colors">
                    [s22_shortcode id="{grid.foring_id}"]
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-6 w-6 ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => copyShortcode(grid.foring_id)}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-primary/10 text-primary">
                    {grid.entry_count} items
                  </span>
                </TableCell>
                <TableCell className="text-right pr-4">
                  <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link href={`/plugin/grids/${grid.foring_id}`}>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleDelete(grid.foring_id)}
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
