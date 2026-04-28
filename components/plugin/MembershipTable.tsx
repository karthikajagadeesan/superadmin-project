import React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export default function MembershipTable() {
    const memberships = [
        { id: "1", user: "john@example.com", plan: "pro", license: "S22-4D9E-XXXX", status: "Active" },
        { id: "2", user: "sarah@client.co", plan: "enterprise", license: "S22-A1B2-XXXX", status: "Active" },
        { id: "3", user: "mike.dev@gmail.com", plan: "standard", license: "S22-F5G6-XXXX", status: "Inactive" },
        { id: "4", user: "tech-team@startup.io", plan: "pro", license: "S22-J9K0-XXXX", status: "Active" },
    ]

    return (
        <div className="rounded-xl border border-border bg-card overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow className="bg-muted/50">
                        <TableHead>User Email</TableHead>
                        <TableHead>Plan</TableHead>
                        <TableHead>License Key</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right pr-6">Joined</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {memberships.map((m) => (
                        <TableRow key={m.id} className="hover:bg-muted/30">
                            <TableCell className="font-medium">{m.user}</TableCell>
                            <TableCell>
                                <Badge variant="secondary" className="capitalize px-2 py-0.5">{m.plan}</Badge>
                            </TableCell>
                            <TableCell className="font-mono text-xs">{m.license}</TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <div className={cn("h-2 w-2 rounded-full", m.status === "Active" ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]" : "bg-gray-400")} />
                                    <span className="text-sm font-medium">{m.status}</span>
                                </div>
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground pr-6 text-sm">2024-02-15</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
