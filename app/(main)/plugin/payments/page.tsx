import React from 'react'
import PaymentTable from "@/components/plugin/PaymentTable"

export default function PaymentsPage() {
    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Payment History</h2>
            </div>
            
            <PaymentTable />
        </div>
    )
}
