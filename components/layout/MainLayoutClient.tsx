"use client"

import Sidebar from '@/components/sidebar/sidebar';
import { usegeneralStore } from '@/store/general-store';
import { cn } from '@/lib/utils';
import { useSearchParams } from 'next/navigation';

export default function MainLayoutClient({
  children,
  userName
}: {
  children: React.ReactNode;
  userName: string;
}) {
  const isCollapsed = usegeneralStore((state) => state.isCollapsed);
  const searchParams = useSearchParams();
  const isEmbed = searchParams.get('embed') === '1';

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar - Fixed width toggle */}
      {!isEmbed && (
        <div className="hidden md:block">
          <Sidebar userName={userName} />
        </div>
      )}

      {/* Main Content Wrapper */}
      <div className={cn(
        "flex flex-1 flex-col transition-all duration-300",
        isEmbed ? "pl-0" : (isCollapsed ? "md:pl-16" : "md:pl-64")
      )}>
        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className={cn(
             "container mx-auto animate-in fade-in duration-500",
             isEmbed ? "p-0 max-w-none" : "p-6"
          )}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
