"use client";

import { Suspense, use } from "react";
import { useSearchParams } from "next/navigation";
import { AgentPipeline } from "@/components/scan/agent-pipeline";
import { LiveLogStream } from "@/components/scan/live-log-stream";
import { ScanProgressBar } from "@/components/scan/scan-progress-bar";
import { useMockScanStream } from "@/hooks/use-mock-scan-stream";
import { MOCK_SCAN_RESULT } from "@/lib/mock-data";
import { CheckCircle, GitBranch, Loader2 } from "lucide-react";

function LiveScanPageContent({ scanId }: { scanId: string }) {
  const searchParams = useSearchParams();
  const repoUrl = searchParams.get("repoUrl") || MOCK_SCAN_RESULT.repo_url;
  const { agents, logs, progress, isComplete } = useMockScanStream(scanId);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 md:p-8 space-y-2">
        <div className="flex min-w-0 items-center gap-2 font-mono text-sm text-text-secondary">
          <GitBranch className="h-4 w-4 shrink-0" />
          <span className="truncate" title={repoUrl}>{repoUrl}</span>
        </div>
        <h1 className="text-3xl font-headline font-bold tracking-tight text-text-primary">
          SentinelForge is Scanning...
        </h1>
        <ScanProgressBar progress={progress} agents={agents} />
      </div>

      <div className="px-4 md:px-8 py-4">
        <AgentPipeline agents={agents} />
      </div>

      <div className="flex-grow p-4 md:p-8 min-h-0">
        <LiveLogStream logs={logs} />
      </div>

      {isComplete && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4 px-6 text-center text-white">
            <CheckCircle className="w-16 h-16 text-primary" />
            <h2 className="text-2xl font-bold">Scan Complete</h2>
            <p className="text-lg">Redirecting to results...</p>
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        </div>
      )}
    </div>
  );
}


export default function LiveScanPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LiveScanPageContent scanId={id} />
    </Suspense>
  )
}
