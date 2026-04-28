import UserTable from "@/components/shared/UserTable";

const TICKET_USERS: any[] = [
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@ticketing.com",
    role: "User",
    status: "Inactive",
    app: "Ticketing App",
    createdAt: "2026-03-05",
  },
];

export default function TicketUsers() {
  return (
    <div className="mt-6">
      <UserTable users={TICKET_USERS} title="Ticketing App Users" />
    </div>
  );
}
