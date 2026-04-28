import StatWidget from '@/components/shared/StatWidget';
import { Ticket, Users, CreditCard, AlertCircle } from 'lucide-react';
import Header from '@/components/header';

export default function TicketDashboard() {
  const stats = [
    { title: "Tickets Sold", value: "8,200", icon: Ticket, trend: { value: 24, isUp: true } },
    { title: "Event Attendees", value: "4,150", icon: Users },
    { title: "Sales Volume", value: "$128,400", icon: CreditCard, trend: { value: 12, isUp: true } },
    { title: "Open Support", value: "5", icon: AlertCircle, trend: { value: 1, isUp: false } },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatWidget key={index} {...stat} />
        ))}
      </div>
      <div className="rounded-xl border border-border bg-card p-20 text-center">
        <p className="text-muted-foreground">Event management and ticketing analytics will be implemented here.</p>
      </div>
    </div>
  );
}
