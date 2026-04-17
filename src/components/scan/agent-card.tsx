import type { AgentState } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CheckCircle, Loader2 } from "lucide-react";
import { Badge } from "../ui/badge";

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

export function AgentCard({ agent, index }: AgentCardProps) {
  const agentColor = agentColorMap[agent.id];
  const glowColor = `hsla(${agentColor.replace(')', ', 0.4)').replace('hsl(', '')}`;
  const glowColorTransparent = `hsla(${agentColor.replace(')', ', 0)').replace('hsl(', '')}`;
  
  const isIdle = agent.status === 'idle';
  const isActive = agent.status === 'active';
  const isComplete = agent.status === 'complete';

  return (
    <div
      className={cn(
        "w-full md:w-48 h-32 p-4 rounded-xl border border-border-strong bg-surface flex flex-col justify-between transition-all duration-300",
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
        <div className="flex items-baseline gap-2">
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
      </div>
    </div>
  );
}
