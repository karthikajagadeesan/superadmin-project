import React from 'react'
import LicenseTable from "@/components/plugin/LicenseTable"
import LicenseActivationForm from "@/components/plugin/LicenseActivationForm"
import { ShieldCheck, ListChecks } from 'lucide-react'

export default function LicensesPage() {
    return (
        <div className="flex-1 space-y-8 p-8 pt-6 max-w-7xl mx-auto">
            <div className="flex items-center justify-between space-y-2">
                <div>
                   <h2 className="text-3xl font-bold tracking-tight text-foreground">License Management</h2>
                   <p className="text-muted-foreground text-sm mt-1">Manage existing licenses and activate new keys for the S22 Grid Video plugin.</p>
                </div>
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 items-start">
               <div className="xl:col-span-3 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <ListChecks className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-semibold">Active Licenses</h3>
                  </div>
                  <LicenseTable />
               </div>
               
               <div className="xl:col-span-2 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-semibold">Activate New</h3>
                  </div>
                  <LicenseActivationForm />
               </div>
            </div>
        </div>
    )
}
