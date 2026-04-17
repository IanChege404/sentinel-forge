import type { Finding } from "@/lib/types";
import { cn } from "@/lib/utils";
import { SeverityBadge } from "../ui/severity-badge";
import { Badge } from "../ui/badge";
import { AlertTriangle, FileCode2, Shield, ShieldAlert, ShieldCheck } from "lucide-react";
import { Progress } from "../ui/progress";

interface FindingCardProps {
  finding: Finding;
  isSelected: boolean;
  onSelect: (findingId: string) => void;
}

const severityBorderColor: Record<Finding['severity'], string> = {
    CRITICAL: 'border-l-critical',
    HIGH: 'border-l-high',
    MEDIUM: 'border-l-medium',
    LOW: 'border-l-low'
}

export function FindingCard({ finding, isSelected, onSelect }: FindingCardProps) {
  const cardIconMap = {
    CRITICAL: AlertTriangle,
    HIGH: ShieldAlert,
    MEDIUM: Shield,
    LOW: ShieldCheck,
  } as const;
  const CardIcon = cardIconMap[finding.severity];

  return (
    <button
      type="button"
      onClick={() => onSelect(finding.id)}
      className={cn(
        "block w-full text-left p-4 rounded-lg border-l-4 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-0",
        severityBorderColor[finding.severity],
        isSelected ? "bg-elevated border-border-strong shadow-[0_0_0_1px_hsl(var(--primary)/0.3)]" : "bg-surface border-transparent hover:bg-elevated/50"
      )}
      aria-pressed={isSelected}
    >
      <div className="flex justify-between items-start">
        <SeverityBadge severity={finding.severity} />
        <Badge variant="outline" className="font-mono text-xs border-border-strong">
            CVSS {finding.cvss_score.toFixed(1)}
        </Badge>
      </div>
      <div className="mt-2 flex items-start gap-2">
        <CardIcon className="mt-0.5 h-4 w-4 shrink-0 text-text-tertiary" />
        <h3 className="font-semibold text-text-primary text-base truncate">
          {finding.title}
        </h3>
      </div>
      <p className="text-sm text-text-secondary truncate">{finding.type}</p>
      <div className="mt-3 flex items-center justify-between font-mono text-xs text-text-tertiary">
        <div className="flex items-center gap-2 truncate">
            <FileCode2 className="w-3 h-3"/>
            <span className="truncate">{finding.file_path}:{finding.line_number}</span>
        </div>
        <div className="flex items-center gap-2">
            <span>{finding.agent_confidence}%</span>
        </div>
      </div>
       <Progress value={finding.agent_confidence} className="h-1 mt-1 bg-inset" />
    </button>
  );
}
