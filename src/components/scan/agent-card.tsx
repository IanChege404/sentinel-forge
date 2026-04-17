import type { AgentState } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CheckCircle, Loader2, Radar, ShieldAlert, Bot, Wrench, FileText } from "lucide-react";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";

interface AgentCardProps {
  agent: AgentState;
  index: number;
}

const agentColorMap = {
  scout: 'var(--agent-scout)',
  threat_modeler: 'var(--agent-threat)',
  exploit_chainer: 'var(--agent-exploit)',
  patch_agent: 'var(--agent-patch)',
  report_agent: 'var(--agent-report)',
};

const agentIconMap = {
  scout: Radar,
  threat_modeler: ShieldAlert,
  exploit_chainer: Bot,
  patch_agent: Wrench,
  report_agent: FileText,
};

export function AgentCard({ agent, index }: AgentCardProps) {
  const agentColor = agentColorMap[agent.id];
  const AgentIcon = agentIconMap[agent.id];
  const glowColor = `hsla(${agentColor.replace(')', ', 0.4)').replace('hsl(', '')}`;
  const glowColorTransparent = `hsla(${agentColor.replace(')', ', 0)').replace('hsl(', '')}`;
  
  const isIdle = agent.status === 'idle';
  const isActive = agent.status === 'active';
  const isComplete = agent.status === 'complete';

  return (
    <div
      className={cn(
        "w-full md:w-48 h-36 p-4 rounded-xl border border-border-strong bg-surface flex flex-col justify-between transition-all duration-300",
        isIdle && "opacity-50",
        isActive && "border-primary/50 shadow-lg animate-pulse-border",
        isComplete && "border-primary/20"
      )}
      style={{
        '--glow-color': glowColor,
        '--glow-color-transparent': glowColorTransparent,
        animationDuration: '2s'
      } as React.CSSProperties}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
            <AgentIcon className="w-4 h-4 text-text-tertiary" />
            <span className="font-mono text-xs text-text-tertiary">0{index + 1}</span>
            <h3 className="font-headline font-semibold text-text-primary">{agent.name}</h3>
        </div>
        {isActive && <Loader2 className="w-4 h-4 text-primary animate-spin" />}
        {isComplete && <CheckCircle className="w-4 h-4 text-primary" />}
      </div>

      <div className="space-y-1">
        <p className="font-mono text-xs text-text-tertiary truncate h-4">
          {isActive ? (agent.current_action || 'Processing...') : (isComplete ? 'Completed' : 'Waiting...')}
        </p>
        <Badge variant="outline" className="font-mono text-xs" style={{borderColor: `hsl(${agentColor})`, color: `hsl(${agentColor})`}}>
          {agent.id === 'exploit_chainer' ? 
            <span>Llama 3.1 405B <span className="text-yellow-400">★</span></span> :
            agent.model
          }
        </Badge>
        <Progress
          value={isComplete ? 100 : isActive ? 66 : 0}
          className="mt-1 h-1 bg-inset"
        />
      </div>
    </div>
  );
}
