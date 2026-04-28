"use client"

import React, { useState } from "react";
import AppLayout from "@/components/shared/AppLayout";
import BookingDashboard from "./BookingDashboard";
import BookingUsers from "./BookingUsers";
import Header from "@/components/header";
import { Calendar } from "lucide-react";

export default function BookingAppContainer() {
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
        heading="Booking App"
        description="Manage hotel bookings, room schedules, and guests."
        icon={Calendar}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Booking App" },
        ]}
      />

      <AppLayout activeTab={activeTab} onTabAction={setActiveTab} tabs={tabs}>
        {activeTab === "overview" && <BookingDashboard />}
        {activeTab === "users" && <BookingUsers />}
        {activeTab === "management" && (
          <div className="flex h-64 items-center justify-center rounded-xl border border-dashed text-muted-foreground">
            Booking-specific management tools will be here.
          </div>
        )}
        {activeTab === "settings" && (
          <div className="flex h-64 items-center justify-center rounded-xl border border-dashed text-muted-foreground">
            Booking App configuration options.
          </div>
        )}
      </AppLayout>
    </div>
  );
}
