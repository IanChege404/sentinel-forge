import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Download, Eye } from "lucide-react";

const MOCK_REPORTS = [
  {
    id: "rpt_001",
    scanId: "scan_dem_001",
    repo: "juiced-org/juiced",
    risk: "Critical",
    findings: 6,
    generatedAt: "2026-05-05T10:10:05Z",
  },
  {
    id: "rpt_002",
    scanId: "scan_abc_123",
    repo: "acme-corp/legacy-api",
    risk: "High",
    findings: 17,
    generatedAt: "2026-05-04T18:32:00Z",
  },
  {
    id: "rpt_003",
    scanId: "scan_ghi_789",
    repo: "paper-co/frontend-app",
    risk: "Medium",
    findings: 4,
    generatedAt: "2026-05-03T11:03:00Z",
  },
] as const;

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight text-text-primary">
          Reports
        </h1>
        <p className="text-text-secondary mt-1">
          Download and manage your executive security reports.
        </p>
      </div>
      <Card className="bg-surface border-border-subtle">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-xl">
            <FileText className="w-5 h-5 text-primary" />
            Generated Reports
          </CardTitle>
          <CardDescription>
            Mock report entries for frontend review before backend PDF wiring.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {MOCK_REPORTS.map((report) => (
            <div
              key={report.id}
              className="rounded-lg border border-border-subtle bg-inset p-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 space-y-1">
                  <p className="truncate font-semibold text-text-primary">{report.repo}</p>
                  <p className="text-sm text-text-secondary">
                    {report.findings} findings • Generated {formatDistanceToNow(new Date(report.generatedAt))} ago
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className="w-fit border-border-strong font-medium"
                >
                  {report.risk} Risk
                </Badge>
              </div>

              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <Button asChild size="sm" variant="outline" className="border-border-strong">
                  <Link href={`/scan/${report.scanId}/results`}>
                    <Eye className="mr-2 h-4 w-4" />
                    View Source Scan
                  </Link>
                </Button>
                <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF (Mock)
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
