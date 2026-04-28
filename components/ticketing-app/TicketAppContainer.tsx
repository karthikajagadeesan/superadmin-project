"use client"

import React, { useState } from "react";
import AppLayout from "@/components/shared/AppLayout";
import TicketDashboard from "./TicketDashboard";
import TicketUsers from "./TicketUsers";
import Header from "@/components/header";
import { Ticket } from "lucide-react";

export default function TicketAppContainer() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "users", label: "Users" },
    { id: "management", label: "Management" },
    { id: "settings", label: "Settings" },
  ];

  return (
    <div className="space-y-6">
      <Header
        heading="Ticketing App"
        description="Handle event tickets, seating charts, and sales."
        icon={Ticket}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Ticketing App" },
        ]}
      />

      <AppLayout activeTab={activeTab} onTabAction={setActiveTab} tabs={tabs}>
        {activeTab === "overview" && <TicketDashboard />}
        {activeTab === "users" && <TicketUsers />}
        {activeTab === "management" && (
          <div className="flex h-64 items-center justify-center rounded-xl border border-dashed text-muted-foreground">
            Event management and box office tools.
          </div>
        )}
        {activeTab === "settings" && (
          <div className="flex h-64 items-center justify-center rounded-xl border border-dashed text-muted-foreground">
            Ticketing App specific configuration.
          </div>
        )}
      </AppLayout>
    </div>
  );
}
