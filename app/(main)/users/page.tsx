import Header from "@/components/header";
import UserTable from "@/components/shared/UserTable";
import { Users } from "lucide-react";

// Mock users data for development
const MOCK_USERS: any[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    role: "SuperAdmin",
    status: "Active",
    app: "Global",
    createdAt: "2026-01-15",
  },
  {
    id: "2",
    name: "Sarah Smith",
    email: "sarah@bookingapp.com",
    role: "Admin",
    status: "Active",
    app: "Booking App",
    createdAt: "2026-02-10",
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@ticketing.com",
    role: "User",
    status: "Inactive",
    app: "Ticketing App",
    createdAt: "2026-03-05",
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emily@bookingapp.com",
    role: "User",
    status: "Active",
    app: "Booking App",
    createdAt: "2026-03-12",
  },
];

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <Header
        heading="User Management"
        description="View and manage users across all connected applications."
        icon={Users}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Users" },
        ]}
      />

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <UserTable users={MOCK_USERS} title="All Users" />
      </div>
    </div>
  );
}
