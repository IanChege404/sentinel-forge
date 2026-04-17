import { Suspense } from 'react';
import { MOCK_SCAN_RESULT } from "@/lib/mock-data";
import { FindingsList } from "@/components/results/findings-list";
import { FindingDetailPanel } from "@/components/results/finding-detail-panel";
import { GitBranch, Clock, FileDown, AlertCircle, ShieldAlert, BadgeCheck, ShieldQuestion } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';


function SeveritySummary() {
  const scan = MOCK_SCAN_RESULT;
  const { summary } = scan;

  const total = summary.total_findings;
  const critical = summary.critical;
  const high = summary.high;
  const medium = summary.medium;

  const segments = [
    { severity: 'critical', value: critical, color: 'bg-critical' },
    { severity: 'high', value: high, color: 'bg-high' },
    { severity: 'medium', value: medium, color: 'bg-medium' },
  ];

  return (
    <Card className="bg-inset border-border-subtle mt-4">
      <CardContent className="p-4 space-y-3">
        <div className="flex justify-between items-center text-sm">
          <div className="flex gap-4">
             <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-critical" />
                <span className="font-bold">{critical}</span>
                <span className="text-text-tertiary">Critical</span>
            </div>
             <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-high" />
                <span className="font-bold">{high}</span>
                <span className="text-text-tertiary">High</span>
            </div>
             <div className="flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-medium" />
                <span className="font-bold">{medium}</span>
                <span className="text-text-tertiary">Medium</span>
            </div>
             <div className="flex items-center gap-2">
                <ShieldQuestion className="w-4 h-4 text-low" />
                <span className="font-bold">{summary.low}</span>
                <span className="text-text-tertiary">Low</span>
            </div>
          </div>
            <div className="text-text-tertiary">
                Agent Confidence: <span className="font-bold text-text-primary">91% Avg.</span>
            </div>
        </div>
        <div className="w-full bg-background rounded-full h-2.5 flex overflow-hidden">
          {segments.map(segment => (
            <div
              key={segment.severity}
              className={cn(segment.color)}
              style={{ width: `${(segment.value / total) * 100}%` }}
            />
          ))}
          <div
            className="bg-low"
            style={{ width: `${(summary.low / total) * 100}%` }}
          />
        </div>
      </CardContent>
    </Card>
  )
}

function ResultsPageContent({ selectedFindingId }: { selectedFindingId?: string }) {
  const scan = MOCK_SCAN_RESULT;
  const selectedFinding = scan.findings.find(f => f.id === selectedFindingId) || scan.findings[0];
  const { toast } = useToast();

  const handleExport = () => {
    toast({
      title: "Generating Report...",
      description: "Your executive PDF report is being compiled.",
    });
    setTimeout(() => {
      toast({
        variant: 'success',
        title: "Report Ready!",
        description: "Your report has been downloaded.",
      });
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 md:p-8 space-y-2 border-b border-border-subtle">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-text-secondary font-mono text-sm">
          <div className="flex items-center gap-2">
            <GitBranch className="w-4 h-4" />
            <span>{scan.repo_name}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>
              Scanned {formatDistanceToNow(new Date(scan.completed_at!))} ago
            </span>
          </div>
        </div>
        <div className="flex justify-between items-start">
            <div>
                <h1 className="text-3xl font-headline font-bold tracking-tight text-text-primary">
                Scan Results
                </h1>
                <p className="text-text-secondary mt-1">
                  {scan.summary.total_findings} vulnerabilities found in {scan.summary.files_scanned} files across {scan.summary.lines_scanned.toLocaleString()} lines of code.
                </p>
            </div>
            <Button onClick={handleExport}>
                <FileDown className="mr-2 h-4 w-4" />
                Export PDF Report
            </Button>
        </div>
        <SeveritySummary />
      </div>

      <div className="flex-grow grid grid-cols-1 lg:grid-cols-10 min-h-0">
        <div className="lg:col-span-3 h-full min-h-0 border-r border-border-subtle">
          <FindingsList
            findings={scan.findings}
            selectedFindingId={selectedFinding.id}
          />
        </div>
        <div className="lg:col-span-7 h-full min-h-0">
          <FindingDetailPanel
            key={selectedFinding.id} // Re-mount component on selection change
            finding={selectedFinding}
          />
        </div>
      </div>
    </div>
  );
}

export default function Page({
  searchParams,
}: {
  searchParams?: { finding?: string };
}) {
  const selectedFindingId = searchParams?.finding;

  return (
    <Suspense fallback={<div>Loading results...</div>}>
      <ResultsPageContent selectedFindingId={selectedFindingId} />
    </Suspense>
  )
}
