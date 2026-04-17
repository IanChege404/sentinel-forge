"use client";

import { use, useEffect, useMemo, useState } from "react";
import { MOCK_SCAN_RESULT } from "@/lib/mock-data";
import { FindingsList } from "@/components/results/findings-list";
import { FindingDetailPanel } from "@/components/results/finding-detail-panel";
import {
  GitBranch,
  Clock,
  FileDown,
  AlertCircle,
  ShieldAlert,
  BadgeCheck,
  ShieldQuestion,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

function SeveritySummary() {
  const scan = MOCK_SCAN_RESULT;
  const { summary } = scan;

  if (!summary) {
    return null;
  }

  const total = summary.total_findings;
  const critical = summary.critical;
  const high = summary.high;
  const medium = summary.medium;

  const segments = [
    { severity: "critical", value: critical, color: "bg-critical" },
    { severity: "high", value: high, color: "bg-high" },
    { severity: "medium", value: medium, color: "bg-medium" },
  ];

  return (
    <Card className="mt-4 border-border-subtle bg-inset">
      <CardContent className="space-y-3 p-4">
        <div className="flex flex-col gap-2 text-sm lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-critical" />
              <span className="font-bold">{critical}</span>
              <span className="text-text-tertiary">Critical</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-high" />
              <span className="font-bold">{high}</span>
              <span className="text-text-tertiary">High</span>
            </div>
            <div className="flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-medium" />
              <span className="font-bold">{medium}</span>
              <span className="text-text-tertiary">Medium</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldQuestion className="h-4 w-4 text-low" />
              <span className="font-bold">{summary.low}</span>
              <span className="text-text-tertiary">Low</span>
            </div>
          </div>
          <div className="text-text-tertiary lg:text-right">
            Agent Confidence: <span className="font-bold text-text-primary">91% Avg.</span>
          </div>
        </div>
        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-background">
          {segments.map((segment) => (
            <div
              key={segment.severity}
              className={cn(segment.color)}
              style={{ width: `${(segment.value / total) * 100}%` }}
            />
          ))}
          <div className="bg-low" style={{ width: `${(summary.low / total) * 100}%` }} />
        </div>
      </CardContent>
    </Card>
  );
}

function ResultsPageContent({ selectedFindingId }: { selectedFindingId?: string }) {
  const scan = MOCK_SCAN_RESULT;
  const { toast } = useToast();
  const [activeFindingId, setActiveFindingId] = useState(
    selectedFindingId ?? scan.findings[0]?.id
  );

  useEffect(() => {
    setActiveFindingId(selectedFindingId ?? scan.findings[0]?.id);
  }, [selectedFindingId, scan.findings]);

  const selectedFinding = useMemo(
    () => scan.findings.find((finding) => finding.id === activeFindingId) ?? scan.findings[0],
    [activeFindingId, scan.findings]
  );

  const handleExport = () => {
    toast({
      title: "Generating Report...",
      description: "Your executive PDF report is being compiled.",
    });
    setTimeout(() => {
      toast({
        variant: "success",
        title: "Report Ready!",
        description: "Your report has been downloaded.",
      });
    }, 2000);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="space-y-2 border-b border-border-subtle p-4 md:p-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-sm text-text-secondary">
          <div className="flex items-center gap-2">
            <GitBranch className="h-4 w-4" />
            <span className="truncate">{scan.repo_name}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>Scanned {formatDistanceToNow(new Date(scan.completed_at!))} ago</span>
          </div>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-headline font-bold tracking-tight text-text-primary sm:text-3xl">
              Scan Results
            </h1>
            {scan.summary && (
              <p className="mt-1 text-text-secondary">
                {scan.summary.total_findings} vulnerabilities found in {scan.summary.files_scanned} files across {scan.summary.lines_scanned.toLocaleString()} lines of code.
              </p>
            )}
          </div>
          <Button onClick={handleExport} className="w-full sm:w-auto">
            <FileDown className="mr-2 h-4 w-4" />
            Export PDF Report
          </Button>
        </div>
        <SeveritySummary />
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 xl:grid-cols-[380px_minmax(0,1fr)]">
        <div className="h-full min-h-0 border-r border-border-subtle">
          <FindingsList
            findings={scan.findings}
            selectedFindingId={selectedFinding.id as string}
            onSelectFinding={setActiveFindingId}
          />
        </div>
        <div className="h-full min-h-0">
          <FindingDetailPanel finding={selectedFinding} />
        </div>
      </div>
    </div>
  );
}

export default function Page({
  searchParams,
}: {
  searchParams?: Promise<{ finding?: string }>;
}) {
  const resolvedSearchParams = searchParams ? use(searchParams) : undefined;

  return <ResultsPageContent selectedFindingId={resolvedSearchParams?.finding} />;
}
