"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { usegeneralStore } from "@/store/general-store"

interface SidebarItemProps {
  icon: LucideIcon
  label: string
  href: string
}

export function SidebarItem({ icon: Icon, label, href }: SidebarItemProps) {
  const pathname = usePathname()
  const isCollapsed = usegeneralStore((state) => state.isCollapsed)
  const isActive = pathname === href || pathname.startsWith(`${href}/`)

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted",
        isActive 
          ? "bg-primary/10 text-primary hover:bg-primary/20" 
          : "text-sidebar-foreground hover:text-foreground/80 hover:bg-muted",
        isCollapsed && "justify-center px-2"
      )}
    >
      <Icon className={cn("h-5 w-5 shrink-0", isActive ? "text-primary" : "text-sidebar-foreground")} />
      {!isCollapsed && <span>{label}</span>}
    </Link>
  )
}
