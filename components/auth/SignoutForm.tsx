"use client";

import React from "react";
import { LogOut } from "lucide-react";
import { signOut } from "@/app/actions/auth-actions";
import { cn } from "@/lib/utils";
import { usegeneralStore } from "@/store/general-store";

interface SignoutFormProps {
  userName: string;
}

export default function SignoutForm({ userName }: SignoutFormProps) {
  const isCollapsed = usegeneralStore((state) => state.isCollapsed);
  const firstLetter = userName ? userName.charAt(0).toUpperCase() : "U";

  const handleSignout = async () => {
    await signOut();
  };

  return (
    <div 
      onClick={handleSignout}
      className={cn(
        "flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted",
        isCollapsed && "justify-center px-2"
      )}
    >
      {/* Avatar Circle */}
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
        {firstLetter}
      </div>

      {!isCollapsed && (
        <div className="flex flex-1 items-center justify-between overflow-hidden">
          <span className="truncate pr-2">{userName}</span>
          <LogOut className="h-4 w-4 shrink-0 text-muted-foreground" />
        </div>
      )}
      
      {/* No 'Sign out' text as per requirement */}
    </div>
  );
}
