import React from 'react'
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { LicenseStatus } from "@/types/database-type"

export default function LicenseStatusBadge({ status }: { status: LicenseStatus }) {
    const variants: Record<LicenseStatus, string> = {
        active: "bg-green-500/10 text-green-500 hover:bg-green-500/20",
        expired: "bg-red-500/10 text-red-500 hover:bg-red-500/20",
        suspended: "bg-orange-500/10 text-orange-500 hover:bg-orange-500/20",
    }

    return (
        <Badge variant="outline" className={cn("capitalize font-medium px-2 py-0.5 border-none", variants[status])}>
            {status}
        </Badge>
    )
}
