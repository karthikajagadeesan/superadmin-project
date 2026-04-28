import Link from 'next/link';
import { LayoutDashboard, Users, Settings, LogOut, ChevronRight, Menu } from 'lucide-react';
import { REGISTERED_APPS } from '@/config/apps.config';
import * as Icons from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-background transition-transform">
      <div className="flex h-full flex-col px-3 py-4">
        {/* Logo Section */}
        <div className="mb-10 flex items-center px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <LayoutDashboard className="h-6 w-6" />
          </div>
          <span className="ml-3 text-xl font-bold tracking-tight text-foreground">
            SuperAdmin
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1">
          <Link
            href="/dashboard"
            className="group flex items-center rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
          >
            <LayoutDashboard className="mr-3 h-5 w-5 text-muted-foreground group-hover:text-foreground" />
            Dashboard
          </Link>

          {/* Applications Section */}
          <div className="pt-4 pb-2">
            <p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Applications
            </p>
            <div className="mt-2 space-y-1">
              {REGISTERED_APPS.map((app) => {
                const IconComponent = (Icons as any)[app.icon] || LayoutDashboard;
                return (
                  <Link
                    key={app.id}
                    href={app.route}
                    className="group flex items-center rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <IconComponent className="mr-3 h-5 w-5 opacity-70 group-hover:opacity-100" />
                    {app.name}
                    <ChevronRight className="ml-auto h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                );
              })}
            </div>
          </div>

          <Link
            href="/users"
            className="group flex items-center rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Users className="mr-3 h-5 w-5 opacity-70 group-hover:opacity-100" />
            Users
          </Link>

          <Link
            href="/settings"
            className="group flex items-center rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Settings className="mr-3 h-5 w-5 opacity-70 group-hover:opacity-100" />
            Settings
          </Link>
        </nav>

        {/* Bottom Section */}
        <div className="mt-auto border-t border-border pt-4">
          <button className="flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10">
            <LogOut className="mr-3 h-5 w-5" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
