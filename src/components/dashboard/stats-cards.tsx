import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUp, ArrowDown, Shield, AlertTriangle, Timer, GitBranch } from "lucide-react";

const stats = [
  { title: "Total Scans", value: "84", trend: "+12%", icon: Shield, change: "up" },
  { title: "Critical Findings", value: "18", trend: "-3%", icon: AlertTriangle, change: "down" },
  { title: "Avg. Scan Time", value: "8m 12s", trend: "+5s", icon: Timer, change: "up" },
  { title: "Repos Protected", value: "23", trend: "+2", icon: GitBranch, change: "up" },
];

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-surface border-border-subtle hover:border-border-strong transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-text-tertiary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline text-text-primary">{stat.value}</div>
            <p className="text-xs text-text-tertiary flex items-center gap-1">
              {stat.change === 'up' ? <ArrowUp className="h-3 w-3 text-green-500"/> : <ArrowDown className="h-3 w-3 text-red-500"/>}
              <span className={stat.change === 'up' ? 'text-green-500' : 'text-red-500'}>{stat.trend}</span> vs last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
