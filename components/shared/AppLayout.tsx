"use client"

import React, { useState } from 'react';
import { cn } from '@/lib/utils';

interface AppLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabAction: (tab: string) => void;
  tabs: { id: string; label: string }[];
}

export default function AppLayout({ children, activeTab, onTabAction, tabs }: AppLayoutProps) {
  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="border-b border-border">
        <nav className="flex space-x-8" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabAction(tab.id)}
              className={cn(
                "border-b-2 py-4 px-1 text-sm font-medium transition-colors",
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content Area */}
      <div className="animate-in fade-in duration-500">
        {children}
      </div>
    </div>
  );
}
