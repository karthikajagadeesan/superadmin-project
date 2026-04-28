'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, CheckCircle2, ShieldCheck } from 'lucide-react'
import { activateLicense } from "@/app/actions/license-actions"
import { toast } from "sonner"

const licenseSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  license_key: z.string().min(1, "License key is required"),
})

type LicenseFormValues = z.infer<typeof licenseSchema>

export default function LicenseActivationForm() {
  const [showKey, setShowKey] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LicenseFormValues>({
    resolver: zodResolver(licenseSchema),
  })

  const onSubmit = async (values: LicenseFormValues) => {
    try {
      setIsSubmitting(true)
      const res = await activateLicense(values)
      if (res.success) {
        toast.success("License activated successfully!")
        reset()
      } else {
        toast.error(res.error || "Failed to activate license")
      }
    } catch (err) {
      toast.error("An unexpected error occurred")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl max-w-lg mx-auto">
      {/* Background Decorator matching PHP's formbg */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
          <path d="M0 0 L100 0 L100 100 L0 100 Z" fill="currentColor" />
          <defs>
             <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
               <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
             </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="p-8 relative z-10 flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
          <ShieldCheck className="h-8 w-8 text-primary" />
        </div>
        
        <h2 className="text-2xl font-bold text-foreground">Solution22 License</h2>
        <p className="text-muted-foreground text-sm mt-1 mb-6">Activate your S22 Grid Video license to unlock all features.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="w-full text-left space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input 
              id="name" 
              {...register("name")} 
              placeholder="Your Name" 
              className={errors.name ? "border-destructive" : ""}
            />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input 
              id="email" 
              type="email" 
              {...register("email")} 
              placeholder="example@gmail.com" 
              className={errors.email ? "border-destructive" : ""}
            />
            {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="license_key">License Key</Label>
            <div className="relative">
              <Input 
                id="license_key" 
                type={showKey ? "text" : "password"} 
                {...register("license_key")} 
                placeholder="XXXX-XXXX-XXXX-XXXX" 
                className={`pr-10 ${errors.license_key ? "border-destructive" : ""}`}
              />
              <button 
                type="button" 
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.license_key && <p className="text-xs text-destructive">{errors.license_key.message}</p>}
          </div>

          <Button type="submit" className="w-full mt-2 font-bold py-6 group" disabled={isSubmitting}>
             {isSubmitting ? "Activating..." : (
               <div className="flex items-center gap-2">
                 Activate License <CheckCircle2 className="h-4 w-4 transition-transform group-hover:scale-125" />
               </div>
             )}
          </Button>
          
          <p className="text-[10px] text-center text-muted-foreground mt-4 uppercase tracking-widest font-bold">
            Powered by Solution22 License Engine
          </p>
        </form>
      </div>
    </div>
  )
}
