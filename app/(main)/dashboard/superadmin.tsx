import Link from 'next/link';
import { 
  Users, 
  Settings, 
  Calendar, 
  Ticket, 
  Activity, 
  TrendingUp,
  ArrowUpRight,
  UserPlus,
  LayoutDashboard
} from 'lucide-react';
import StatWidget from '@/components/shared/StatWidget';
import AppCard from '@/components/shared/AppCard';
import Header from '@/components/header';
import { REGISTERED_APPS } from '@/config/apps.config';

export default async function SuperadminDashboard() {
  // Mock data for the dashboard
  const stats = [
    { title: "Total Users", value: "2,543", icon: Users, trend: { value: 12, isUp: true }, description: "from last month" },
    { title: "Active Sessions", value: "482", icon: Activity, trend: { value: 5, isUp: true }, description: "live right now" },
    { title: "Sync Status", value: "98.2%", icon: TrendingUp, trend: { value: 2, isUp: true }, description: "successful syncs" },
    { title: "New Users", value: "124", icon: UserPlus, trend: { value: 8, isUp: false }, description: "past 7 days" },
  ];

  const appData = [
    {
      id: "booking-app",
      description: "Manage hotel bookings, room schedules, and reservation services.",
      stats: [
        { label: "Bookings", value: "1,240" },
        { label: "Revenue", value: "$45.2k" }
      ]
    },
    {
      id: "ticketing-app",
      description: "Handle event tickets, seating charts, and box office sales.",
      stats: [
        { label: "Tickets Sold", value: "8,200" },
        { label: "Active Events", value: "24" }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header with Breadcrumbs */}
      <Header 
        heading="Dashboard Overview" 
        description="Monitor system-wide activity and manage connected applications."
        // icon={LayoutDashboard}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" }
        ]}
        // specialButtons={
        //   <button className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
        //     <Activity className="mr-2 h-4 w-4" />
        //     System Health
        //   </button>
        // }
      />

      {/* KPI Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatWidget key={index} {...stat} />
        ))}
      </div>

      {/* Applications Section */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight text-foreground">Connected Applications</h2>
          <Link href="/applications" className="flex items-center text-sm font-medium text-primary hover:underline">
            View all <ArrowUpRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          {REGISTERED_APPS.map((app) => {
            const detail = appData.find(d => d.id === app.id);
            return (
              <AppCard 
                key={app.id}
                id={app.id}
                name={app.name}
                icon={app.icon}
                route={app.route}
                description={detail?.description}
                stats={detail?.stats}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
