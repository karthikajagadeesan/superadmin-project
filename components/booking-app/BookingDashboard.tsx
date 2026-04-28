import StatWidget from '@/components/shared/StatWidget';
import { Calendar, Users, DollarSign, Clock } from 'lucide-react';
import Header from '@/components/header';

export default function BookingDashboard() {
  const stats = [
    { title: "Total Bookings", value: "1,240", icon: Calendar, trend: { value: 10, isUp: true } },
    { title: "Active Guests", value: "86", icon: Users },
    { title: "Revenue", value: "$45,200", icon: DollarSign, trend: { value: 15, isUp: true } },
    { title: "Pending Requests", value: "12", icon: Clock, trend: { value: 2, isUp: false } },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatWidget key={index} {...stat} />
        ))}
      </div>
      <div className="rounded-xl border border-border bg-card p-20 text-center">
        <p className="text-muted-foreground">Booking charts and detailed reports will be implemented here.</p>
      </div>
    </div>
  );
}
