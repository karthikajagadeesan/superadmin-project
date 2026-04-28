import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import OverviewCards from "@/components/plugin/OverviewCards"
import RevenueChart from "@/components/plugin/RevenueChart"

export default function OverviewPage() {
    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Overview Dashboard</h2>
            </div>
            
            {/* KPI Cards */}
            <OverviewCards />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 bg-card">
                    <CardHeader>
                        <CardTitle>Revenue Analytics</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <RevenueChart />
                    </CardContent>
                </Card>
                <Card className="col-span-3 bg-card">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Recent transactions will appear here.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
