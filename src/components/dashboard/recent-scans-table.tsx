"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  MoreHorizontal,
  ShieldCheck,
  View,
  FileDown,
  Trash2,
} from "lucide-react";
import { Button } from "../ui/button";
import { StatusBadge } from "../ui/status-badge";
import { MOCK_RECENT_SCANS } from "@/lib/mock-data";
import { formatDistanceToNow } from "date-fns";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Skeleton } from "../ui/skeleton";
import { cn } from "@/lib/utils";

export function RecentScansTable() {
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <Card className="bg-surface border-border-subtle">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 font-headline text-xl">
            <ShieldCheck className="w-6 h-6 text-primary" />
            Recent Scans
          </CardTitle>
          <Button asChild variant="ghost" className="text-primary">
            <Link href="/scan/scan_dem_001/results">View all</Link>
          </Button>
        </div>
        <CardDescription>
          An overview of your most recent security audits.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!isClient ? <Skeleton className="h-48 w-full"/> : (
        <Table className="table-fixed md:table-auto">
          <TableHeader>
            <TableRow className="border-border-subtle">
              <TableHead>Repository</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-center hidden md:table-cell">Critical</TableHead>
              <TableHead className="text-center hidden md:table-cell">High</TableHead>
              <TableHead className="text-center hidden md:table-cell">Medium</TableHead>
              <TableHead className="hidden md:table-cell">Duration</TableHead>
              <TableHead>Date</TableHead>
                <TableHead className="text-right hidden md:table-cell">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_RECENT_SCANS.map((scan) => (
              <TableRow
                key={scan.id}
                className={cn(
                  "border-border-subtle transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60",
                  scan.status === "complete" && "cursor-pointer hover:bg-elevated focus-within:bg-elevated"
                )}
                tabIndex={scan.status === "complete" ? 0 : -1}
                role={scan.status === "complete" ? "button" : undefined}
                onClick={() => {
                  if (scan.status === "complete") {
                    router.push(`/scan/${scan.id}/results`);
                  }
                }}
                onKeyDown={(event) => {
                  if (scan.status === "complete" && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    router.push(`/scan/${scan.id}/results`);
                  }
                }}
              >
                <TableCell className="font-medium text-text-primary">
                  <Link href={`/scan/${scan.id}/results`} className="block max-w-[160px] truncate transition-colors hover:text-primary sm:max-w-none">
                    {scan.repo_name}
                  </Link>
                </TableCell>
                <TableCell>
                  <StatusBadge status={scan.status!} />
                </TableCell>
                <TableCell className="text-center font-mono text-critical hidden md:table-cell">
                  {scan.summary?.critical ?? "-"}
                </TableCell>
                <TableCell className="text-center font-mono text-high hidden md:table-cell">
                  {scan.summary?.high ?? "-"}
                </TableCell>
                <TableCell className="text-center font-mono text-medium hidden md:table-cell">
                  {scan.summary?.medium ?? "-"}
                </TableCell>
                <TableCell className="text-text-secondary hidden md:table-cell">
                  {scan.duration_seconds ? `${Math.floor(scan.duration_seconds / 60)}m ${scan.duration_seconds % 60}s` : "-"}
                </TableCell>
                <TableCell className="max-w-[120px] truncate text-text-secondary sm:max-w-none">
                  {scan.completed_at ? `${formatDistanceToNow(new Date(scan.completed_at))} ago` : "-"}
                </TableCell>
                <TableCell className="text-right hidden md:table-cell">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-4 h-4" />
                        <span className="sr-only">Scan actions</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/scan/${scan.id}/results`}>
                          <View className="mr-2 h-4 w-4" />
                          <span>View Results</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        disabled={scan.status !== "complete"}
                      >
                        <FileDown className="mr-2 h-4 w-4" />
                        <span>Download Report</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem disabled className="text-destructive focus:text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        <span>Delete Scan</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        )}
      </CardContent>
    </Card>
  );
}
