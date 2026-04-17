import Link from "next/link";
import type { Finding } from "@/lib/types";
import { cn } from "@/lib/utils";
import { SeverityBadge } from "../ui/severity-badge";
import { Badge } from "../ui/badge";
import { File, GitCommit } from "lucide-react";
import { Progress } from "../ui/progress";

interface FindingCardProps {
  finding: Finding;
  isSelected: boolean;
}

const severityBorderColor: Record<Finding['severity'], string> = {
    CRITICAL: 'border-l-critical',
    HIGH: 'border-l-high',
    MEDIUM: 'border-l-medium',
    LOW: 'border-l-low'
}

export function FindingCard({ finding, isSelected }: FindingCardProps) {
  return (
    <Link
      href={`?finding=${finding.id}`}
      scroll={false}
      className={cn(
        "block p-4 rounded-lg border-l-4 transition-colors",
        severityBorderColor[finding.severity],
        isSelected ? "bg-elevated border-border-strong" : "bg-surface border-transparent hover:bg-elevated/50"
      )}
    >
      <div className="flex justify-between items-start">
        <SeverityBadge severity={finding.severity} />
        <Badge variant="outline" className="font-mono text-xs border-border-strong">
            CVSS {finding.cvss_score.toFixed(1)}
        </Badge>
      </div>
      <h3 className="mt-2 font-semibold text-text-primary text-base truncate">
        {finding.title}
      </h3>
      <p className="text-sm text-text-secondary truncate">{finding.type}</p>
      <div className="mt-3 flex items-center justify-between font-mono text-xs text-text-tertiary">
        <div className="flex items-center gap-2 truncate">
            <File className="w-3 h-3"/>
            <span className="truncate">{finding.file_path}:{finding.line_number}</span>
        </div>
        <div className="flex items-center gap-2">
            <span>{finding.agent_confidence}%</span>
        </div>
      </div>
       <Progress value={finding.agent_confidence} className="h-1 mt-1 bg-inset" />
    </Link>
  );
}
