import UserTable from "@/components/shared/UserTable";

const BOOKING_USERS: any[] = [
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
    id: "4",
    name: "Emily Davis",
    email: "emily@bookingapp.com",
    role: "User",
    status: "Active",
    app: "Booking App",
    createdAt: "2026-03-12",
  },
];

export default function BookingUsers() {
  return (
    <div className="mt-6">
      <UserTable users={BOOKING_USERS} title="Booking App Users" />
    </div>
  );
}
