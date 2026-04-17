"use client";

import Link from "next/link";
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

export function RecentScansTable() {
  const [isClient, setIsClient] = useState(false);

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
            <Link href="/scans">View all</Link>
          </Button>
        </div>
        <CardDescription>
          An overview of your most recent security audits.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!isClient ? <Skeleton className="h-48 w-full"/> : (
        <Table>
          <TableHeader>
            <TableRow className="border-border-subtle">
              <TableHead>Repository</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-center hidden md:table-cell">Critical</TableHead>
              <TableHead className="text-center hidden md:table-cell">High</TableHead>
              <TableHead className="text-center hidden md:table-cell">Medium</TableHead>
              <TableHead className="hidden md:table-cell">Duration</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_RECENT_SCANS.map((scan) => (
              <TableRow key={scan.id} className="border-border-subtle hover:bg-elevated">
                <TableCell className="font-medium text-text-primary">
                  <Link href={`/scan/${scan.id}/results`} className="hover:text-primary transition-colors">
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
                <TableCell className="text-text-secondary">
                  {scan.completed_at ? `${formatDistanceToNow(new Date(scan.completed_at))} ago` : "-"}
                </TableCell>
                <TableCell className="text-right">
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
