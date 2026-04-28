'use client'

import React, { useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Plus, Trash2, Save, ArrowLeft, Upload } from 'lucide-react'
import Link from 'next/link'
import { saveGrid } from "@/app/actions/grid-actions"
import { toast } from "sonner"
import { useRouter } from 'next/navigation'
import { S22GridData } from '@/types/database-type'

const entrySchema = z.object({
  name: z.string().min(1, "Name is required"),
  profession: z.string().optional(),
  content: z.string().optional(),
  style: z.string().optional(),
  image_url: z.string().url("Must be a valid URL").or(z.literal("")),
  video_url: z.string().url("Must be a valid URL").or(z.literal("")),
  c_order: z.number().min(0),
})

const gridSchema = z.object({
  s_title: z.string().min(1, "Title is required"),
  s_cont: z.string().optional(),
  layout: z.coerce.number().min(1).max(4),
  entries: z.array(entrySchema).min(1, "At least one entry is required"),
})

type GridFormValues = z.infer<typeof gridSchema>

interface GridFormProps {
  initialData?: {
    foring_id: string
    s_title: string
    s_cont: string
    layout: number
    entries: S22GridData[]
  }
}

export default function GridForm({ initialData }: GridFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<GridFormValues>({
    resolver: zodResolver(gridSchema),
    defaultValues: initialData ? {
      s_title: initialData.s_title,
      s_cont: initialData.s_cont || "",
      layout: initialData.layout,
      entries: initialData.entries.map(e => ({
        name: e.name,
        profession: e.profession || "",
        content: e.content || "",
        style: e.style || "",
        image_url: e.image_url || "",
        video_url: e.video_url || "",
        c_order: e.c_order,
      }))
    } : {
      s_title: "",
      s_cont: "",
      layout: 1,
      entries: [{ name: "", profession: "", content: "", style: "", image_url: "", video_url: "", c_order: 1 }]
    }
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "entries",
  })

  const onSubmit = async (values: GridFormValues) => {
    try {
      setIsSubmitting(true)
      const res = await saveGrid(initialData?.foring_id || null, {
        s_title: values.s_title,
        s_cont: values.s_cont || "",
        layout: values.layout
      }, values.entries as any)

      if (res.success) {
        toast.success(initialData ? "Grid updated successfully" : "Grid created successfully")
        router.push('/plugin/grids')
        router.refresh()
      } else {
        toast.error(res.error || "Failed to save grid")
      }
    } catch (err) {
      toast.error("An unexpected error occurred")
    } finally {
      setIsSubmitting(false)
    }
  }

  const selectedLayout = watch("layout")

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-5xl mx-auto pb-20">
      <div className="flex items-center justify-between sticky top-0 bg-background/95 backdrop-blur z-20 py-4 border-b border-border mb-6">
        <div className="flex items-center gap-4">
          <Link href="/plugin/grids">
            <Button variant="ghost" size="icon" type="button">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold">{initialData ? "Edit Grid Video" : "Add New Grid Video"}</h1>
        </div>
        <Button type="submit" disabled={isSubmitting} className="font-bold gap-2">
          {isSubmitting ? "Saving..." : <><Save className="h-4 w-4" /> Save Grid</>}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Main Content</h2>
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <Label htmlFor="s_title">Layout Section Title</Label>
                <Input id="s_title" {...register("s_title")} placeholder="e.g. Share. Inspire. Trust." />
                {errors.s_title && <p className="text-xs text-destructive">{errors.s_title.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="s_cont">Layout Section Description</Label>
                <Textarea 
                  id="s_cont" 
                  {...register("s_cont")} 
                  placeholder="Hear what our customers have to say..." 
                  className="min-h-[100px]"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Entries (Persons)</h2>
              <Button 
                type="button" 
                variant="outline" 
                size="sm" 
                onClick={() => append({ name: "", profession: "", content: "", style: "", image_url: "", video_url: "", c_order: fields.length + 1 })}
                className="gap-2"
              >
                <Plus className="h-4 w-4" /> Add Person
              </Button>
            </div>

            {fields.map((field, index) => (
              <div key={field.id} className="bg-card border border-border rounded-xl overflow-hidden shadow-sm group">
                <div className="bg-muted/50 px-4 py-2 border-b border-border flex items-center justify-between">
                  <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Person #{index + 1}</span>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => remove(index)}
                    className="h-7 w-7 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Name</Label>
                      <Input {...register(`entries.${index}.name`)} placeholder="Sarah Johnson" />
                      {errors.entries?.[index]?.name && <p className="text-xs text-destructive">{errors.entries[index].name?.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label>Profession</Label>
                      <Input {...register(`entries.${index}.profession`)} placeholder="Yoga Instructor" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Review Content</Label>
                    <Textarea {...register(`entries.${index}.content`)} placeholder="The experience was amazing..." />
                  </div>

                  <div className="space-y-2">
                    <Label>Style Tags (separate with |)</Label>
                    <Input {...register(`entries.${index}.style`)} placeholder="Yoga|Vinyasa|Hatha" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2"><Upload className="h-3 w-3" /> Image URL</Label>
                      <Input {...register(`entries.${index}.image_url`)} placeholder="https://..." />
                      {errors.entries?.[index]?.image_url && <p className="text-xs text-destructive">{errors.entries[index].image_url?.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2"><Upload className="h-3 w-3" /> Video URL</Label>
                      <Input {...register(`entries.${index}.video_url`)} placeholder="https://..." />
                      {errors.entries?.[index]?.video_url && <p className="text-xs text-destructive">{errors.entries[index].video_url?.message}</p>}
                    </div>
                  </div>
                  
                  <div className="w-24">
                    <Label>Display Order</Label>
                    <Input type="number" {...register(`entries.${index}.c_order`, { valueAsNumber: true })} />
                  </div>
                </div>
              </div>
            ))}

            <Button 
              type="button" 
              variant="outline" 
              className="w-full border-dashed py-8 bg-muted/20 hover:bg-muted/40 transition-colors gap-2"
              onClick={() => append({ name: "", profession: "", content: "", style: "", image_url: "", video_url: "", c_order: fields.length + 1 })}
            >
              <Plus className="h-5 w-5" /> Add One More Person
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Settings</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Layout Style</Label>
                <Select 
                  value={selectedLayout.toString()} 
                  onValueChange={(val) => setValue("layout", parseInt(val))}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select layout" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Layout 1 (Classic Stack)</SelectItem>
                    <SelectItem value="2">Layout 2 (Modern Slider)</SelectItem>
                    <SelectItem value="3">Layout 3 (Pattern Grid)</SelectItem>
                    <SelectItem value="4">Layout 4 (Info Cards)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="p-4 bg-muted rounded-lg border border-border">
                <h4 className="text-sm font-bold mb-2">Layout Help</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Choose a layout that best fits your testimonials. Layout 1 is great for few entries, while Layout 3 handles many items elegantly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  )
}
