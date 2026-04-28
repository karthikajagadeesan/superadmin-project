import React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import LicenseStatusBadge from "./LicenseStatusBadge"
import { MoreHorizontal, FileText, CheckCircle2, XCircle } from 'lucide-react'
import { Button } from "@/components/ui/button"

export default function LicenseTable() {
    // Sample data
    const licenses = [
        { id: "1", key: "S22-4D9E-XXXX-XXXX-9B2F", status: "active", validity: "2027-03-18", version: "2.1.0" },
        { id: "2", key: "S22-A1B2-XXXX-XXXX-C3D4", status: "expired", validity: "2025-01-10", version: "2.0.5" },
        { id: "3", key: "S22-F5G6-XXXX-XXXX-H7I8", status: "suspended", validity: "2026-11-20", version: "2.1.2" },
        { id: "4", key: "S22-J9K0-XXXX-XXXX-L1M2", status: "active", validity: "2027-05-12", version: "2.2.0" },
    ]

    return (
        <div className="rounded-xl border border-border bg-card overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow className="bg-muted/50">
                        <TableHead className="w-[300px]">License Key</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Validity</TableHead>
                        <TableHead>Version</TableHead>
                        <TableHead className="text-right pr-6">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {licenses.map((license) => (
                        <TableRow key={license.id} className="hover:bg-muted/30">
                            <TableCell className="font-mono text-sm">{license.key}</TableCell>
                            <TableCell>
                                <LicenseStatusBadge status={license.status as any} />
                            </TableCell>
                            <TableCell>{license.validity}</TableCell>
                            <TableCell>{license.version}</TableCell>
                            <TableCell className="text-right pr-4">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
