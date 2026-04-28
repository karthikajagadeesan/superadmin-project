import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Key, AlertTriangle, CreditCard, DollarSign, Package } from 'lucide-react'

export default function OverviewCards() {
    const stats = [
        { title: "Total Licenses", value: "1,284", icon: Key, color: "text-blue-500" },
        { title: "Active Licenses", value: "1,102", icon: Package, color: "text-green-500" },
        { title: "Expired Licenses", value: "182", icon: AlertTriangle, color: "text-red-500" },
        { title: "Memberships", value: "856", icon: Users, color: "text-purple-500" },
        { title: "All-Time Revenue", value: "$42,500.00", icon: DollarSign, color: "text-orange-500" },
        { title: "Revenue (MoM)", value: "+12.5%", icon: CreditCard, color: "text-cyan-500" },
    ]

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {stats.map((stat, i) => (
                <Card key={i} className="bg-card">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-xs font-semibold uppercase text-muted-foreground">{stat.title}</CardTitle>
                        <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
