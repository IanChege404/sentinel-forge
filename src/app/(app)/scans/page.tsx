import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "@/components/ui/status-badge";
import { MOCK_RECENT_SCANS } from "@/lib/mock-data";
import { Shield, Eye } from "lucide-react";

export default function ScansPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight text-text-primary">
          All Scans
        </h1>
        <p className="text-text-secondary mt-1">
          Browse and manage all your past and ongoing security scans.
        </p>
      </div>
      <Card className="bg-surface border-border-subtle">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-xl">
            <Shield className="w-5 h-5 text-primary" />
            Scan History
          </CardTitle>
          <CardDescription>
            Mock scan records available for frontend handoff and workflow validation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table className="table-fixed md:table-auto">
            <TableHeader>
              <TableRow>
                <TableHead>Repository</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell text-center">Critical</TableHead>
                <TableHead className="hidden md:table-cell text-center">High</TableHead>
                <TableHead className="hidden md:table-cell text-center">Medium</TableHead>
                <TableHead className="hidden md:table-cell">Duration</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_RECENT_SCANS.map((scan) => {
                const destination = scan.status === "scanning"
                  ? `/scan/${scan.id}/live`
                  : `/scan/${scan.id}/results`;

                return (
                  <TableRow key={scan.id}>
                    <TableCell className="font-medium text-text-primary">
                      <span className="block max-w-[190px] truncate sm:max-w-none">{scan.repo_name}</span>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={scan.status!} />
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-center font-mono text-critical">
                      {scan.summary?.critical ?? "-"}
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-center font-mono text-high">
                      {scan.summary?.high ?? "-"}
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-center font-mono text-medium">
                      {scan.summary?.medium ?? "-"}
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-text-secondary">
                      {scan.duration_seconds
                        ? `${Math.floor(scan.duration_seconds / 60)}m ${scan.duration_seconds % 60}s`
                        : "-"}
                    </TableCell>
                    <TableCell className="text-text-secondary">
                      <span className="block max-w-[120px] truncate sm:max-w-none">
                        {scan.completed_at
                          ? `${formatDistanceToNow(new Date(scan.completed_at))} ago`
                          : "In progress"}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button asChild size="sm" variant="outline" className="border-border-strong">
                        <Link href={destination}>
                          <Eye className="mr-2 h-4 w-4" />
                          {scan.status === "scanning" ? "Live" : "Results"}
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
