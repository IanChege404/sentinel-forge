import { StatsCards } from "@/components/dashboard/stats-cards";
import { NewScanForm } from "@/components/dashboard/new-scan-form";
import { RecentScansTable } from "@/components/dashboard/recent-scans-table";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight text-text-primary">
          Dashboard
        </h1>
        <p className="text-text-secondary mt-1">
          Welcome back, Alex. Here&apos;s your security overview.
        </p>
      </div>
      <StatsCards />
      <div className="grid grid-cols-1 gap-8">
        <NewScanForm />
        <RecentScansTable />
      </div>
    </div>
  );
}
