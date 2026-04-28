"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"
import { usePathname } from "next/navigation"
import { 
    LayoutDashboard, Users, Settings, LogOut, ChevronLeft, Menu, 
    Calendar, Ticket, ChevronDown, ChevronRight, Puzzle, Globe, 
    LayoutGrid, Key, CreditCard, ShoppingBag, FileCode,PanelLeftIcon
} from "lucide-react"
import { cn } from "@/lib/utils"
import { usegeneralStore } from "@/store/general-store"
import { SidebarItem } from "./sidebar-item"
import { ThemeToggle } from "./theme-toggle"
import { REGISTERED_APPS } from "@/config/apps.config"
import * as Icons from "lucide-react"
import SignoutForm from "@/components/auth/SignoutForm"
import { Separator } from "@radix-ui/react-separator"

export default function Sidebar({ userName }: { userName: string }) {
    const isCollapsed = usegeneralStore((state) => state.isCollapsed)
    const toggleSidebar = usegeneralStore((state) => state.toggleSidebar)
    const appsOpenStore = usegeneralStore((state) => state.appsOpen)
    const setAppsOpen = usegeneralStore((state) => state.setAppsOpen)
    const pluginAppOpenStore = usegeneralStore((state) => state.pluginAppOpen)
    const setPluginAppOpen = usegeneralStore((state) => state.setPluginAppOpen)
    
    const pathname = usePathname()
    const { resolvedTheme } = useTheme()
    const [mounted, setMounted] = React.useState(false)

    // Ensure we are mounted before rendering to avoid hydration mismatch
    React.useEffect(() => {
        setMounted(true)
    }, [])
    
    // Use mounted state to avoid mismatch with persisted Zustand state
    const appsOpen = mounted ? appsOpenStore : false
    const pluginAppOpen = mounted ? pluginAppOpenStore : false

    const logoSrc = mounted && resolvedTheme === "dark" 
        ? "/s22_logo.svg" 
        : "/solution22-logo.png"

    return (
        <aside 
            className={cn(
                "fixed left-0 top-0 z-40 h-screen border-r border-border shadow-2xl transition-all duration-300",
                isCollapsed ? "w-16" : "w-64"
            )}
        >
            <div className="flex h-full flex-col px-3 py-4">
                {/* Logo Section */}
                <div className={cn("mb-10 flex items-center h-12 overflow-hidden", isCollapsed ? "justify-center" : "px-2")}>
                    <Image 
                        src={logoSrc} 
                        alt="Solution22 Logo" 
                        width={isCollapsed ? 32 : 120} 
                        height={20}
                        className="object-contain"
                        priority
                    />
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 space-y-2 overflow-y-auto pr-1">
                     <Separator className="bg-sidebar-border mb-4" />
                    <SidebarItem href="/dashboard" label="Dashboard" icon={LayoutDashboard} />
                    
                    {/* Applications Section Accordion */}
                    <div className="space-y-1">
                        <button 
                            onClick={() => setAppsOpen(!appsOpen)}
                             className={cn(
                                "flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold uppercase tracking-wider text-sidebar-foreground hover:bg-muted",
                                isCollapsed && "justify-center"
                            )}
                        >
                            {isCollapsed ? <LayoutGrid className="h-5 w-5" /> : (
                                <>
                                    <span>Applications</span>
                                    {appsOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                </>
                            )}
                        </button>
                        
                        {!isCollapsed && appsOpen && (
                            <div className="mt-1 space-y-1 pl-2 border-l border-sidebar-border ml-3">
                                <SidebarItem href="/booking" label="Booking App" icon={Calendar} />
                                <SidebarItem href="/ticketing" label="Ticketing App" icon={Ticket} />
                                
                                {/* Plugin App Sub-Accordion */}
                                <div className="space-y-1">
                                    <button 
                                        onClick={() => setPluginAppOpen(!pluginAppOpen)}
                                        className={cn(
                                            "flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-muted",
                                        )}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Puzzle className="h-4 w-4" />
                                            <span>Plugin App</span>
                                        </div>
                                        {pluginAppOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                    </button>
                                    
                                    {pluginAppOpen && (
                                        <div className="mt-1 space-y-1 pl-4">
                                            <SidebarItem href="/plugin/overview" label="Overview" icon={LayoutDashboard} />
                                            <SidebarItem href="/plugin/layouts" label="Layouts" icon={LayoutGrid} />
                                            <SidebarItem href="/plugin/memberships" label="Memberships" icon={Users} />
                                            <SidebarItem href="/plugin/script" label="Copy Script" icon={FileCode} />
                                            <SidebarItem href="/plugin/licenses" label="License" icon={Key} />
                                            <SidebarItem href="/plugin/payments" label="Payments" icon={CreditCard} />
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Removed wordpress-UI redundant item as requested */}

                    <div className="pt-2">
                         <SidebarItem href="/users" label="Users" icon={Users} />
                    </div>

                    <div className="pt-2">
                         <SidebarItem href="/settings" label="Settings" icon={Settings} />
                    </div>
                   
                </nav>

                {/* Bottom Section */}
                <div className="mt-auto space-y-2  pt-4">
                    <ThemeToggle />
                    
                    {/* Collapse Toggle */}
                    <button 
                        onClick={toggleSidebar}
                        className={cn(
                            "flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-muted",
                            isCollapsed && "justify-center"
                        )}
                    >
                        {isCollapsed ? <Menu className="h-5 w-5" /> : (
                            <>
                                <PanelLeftIcon className="h-4 w-4" />
                                <span className="ml-3">Collapse Sidebar</span>
                            </>
                        )}
                    </button>
 
                  
                </div>
                  {/* Separator */}
          <Separator className="bg-sidebar-border my-4" />
                 <SignoutForm userName={userName} />
            </div>
        </aside>
    )
}
