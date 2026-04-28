import Link from 'next/link';
import * as Icons from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';

interface AppCardProps {
  id: string;
  name: string;
  icon: string;
  route: string;
  description?: string;
  stats?: {
    label: string;
    value: string | number;
  }[];
}

export default function AppCard({ id, name, icon, route, description, stats }: AppCardProps) {
  const IconComponent = (Icons as any)[icon] || Icons.LayoutDashboard;

  return (
    <Link href={route} className="block group">
      <Card className="h-full border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <IconComponent className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-xl font-bold text-foreground">{name}</CardTitle>
            {description && <CardDescription className="line-clamp-1 mt-1">{description}</CardDescription>}
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-transform group-hover:translate-x-1" />
        </CardHeader>
        
        {stats && stats.length > 0 && (
          <CardContent>
            <div className="grid grid-cols-2 gap-4 border-t border-border pt-4">
              {stats.map((stat, index) => (
                <div key={index}>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                  <p className="mt-1 text-lg font-bold text-foreground">{stat.value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        )}
      </Card>
    </Link>
  );
}
