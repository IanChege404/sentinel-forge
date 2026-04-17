import type { AgentState } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Progress } from "../ui/progress";

interface ScanProgressBarProps {
  progress: number;
  agents: AgentState[];
}

const agentColorMap: { [key: string]: string } = {
  scout: 'bg-agent-scout',
  threat_modeler: 'bg-agent-threat',
  exploit_chainer: 'bg-agent-exploit',
  patch_agent: 'bg-agent-patch',
  report_agent: 'bg-agent-report',
};

export function ScanProgressBar({ progress, agents }: ScanProgressBarProps) {
  const agentProgress = 100 / agents.length;

  return (
    <div className="w-full h-2 bg-inset rounded-full overflow-hidden flex">
      {agents.map((agent, index) => {
        let width = 0;
        if (agent.status === 'complete') {
          width = 100;
        } else if (agent.status === 'active') {
          const agentStartTime = index * agentProgress;
          const agentProgressPercent = (progress - agentStartTime) / agentProgress;
          width = Math.max(0, Math.min(100, agentProgressPercent * 100));
        }

        return (
          <div key={agent.id} className="h-full" style={{ width: `${agentProgress}%` }}>
            <div
              className={cn("h-full rounded-full transition-all duration-500 ease-linear", agentColorMap[agent.id])}
              style={{ width: `${width}%` }}
            />
          </div>
        );
      })}
    </div>
  );
}
