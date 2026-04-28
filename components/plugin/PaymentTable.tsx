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
import { ExternalLink, CreditCard } from 'lucide-react'
import { Button } from "@/components/ui/button"

export default function PaymentTable() {
    const payments = [
        { id: "1", date: "2024-03-18", user: "john@example.com", amount: "$149.00", currency: "USD", status: "succeeded" },
        { id: "2", date: "2024-03-17", user: "sarah@client.co", amount: "$299.00", currency: "USD", status: "pending" },
        { id: "3", date: "2024-03-15", user: "mike.dev@gmail.com", amount: "$99.00", currency: "USD", status: "refunded" },
        { id: "4", date: "2024-03-12", user: "tech-team@startup.io", amount: "$149.00", currency: "USD", status: "failed" },
    ]

    const statusColors: Record<string, string> = {
        succeeded: "bg-green-500/10 text-green-500 hover:bg-green-500/20",
        pending: "bg-orange-500/10 text-orange-500 hover:bg-orange-500/20",
        refunded: "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20",
        failed: "bg-red-500/10 text-red-500 hover:bg-red-500/20",
    }

    return (
        <div className="rounded-xl border border-border bg-card overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow className="bg-muted/50">
                        <TableHead>Date</TableHead>
                        <TableHead>User Email</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right pr-6">Receipt</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {payments.map((p) => (
                        <TableRow key={p.id} className="hover:bg-muted/30">
                            <TableCell className="text-sm font-medium">{p.date}</TableCell>
                            <TableCell className="text-sm text-foreground">{p.user}</TableCell>
                            <TableCell className="text-sm font-semibold">{p.amount}</TableCell>
                            <TableCell>
                                <Badge variant="outline" className={`capitalize font-medium border-none px-2 py-0.5 ${statusColors[p.status]}`}>
                                    {p.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right pr-4">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                                    <ExternalLink className="h-4 w-4" />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
