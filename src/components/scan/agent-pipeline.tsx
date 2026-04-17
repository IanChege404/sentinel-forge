import type { AgentState } from "@/lib/types";
import { AgentCard } from "./agent-card";
import { ChevronRight } from "lucide-react";

interface AgentPipelineProps {
  agents: AgentState[];
}

export function AgentPipeline({ agents }: AgentPipelineProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:flex md:flex-row items-center justify-center md:justify-start md:gap-0">
      {agents.map((agent, index) => (
        <div key={agent.id} className="w-full md:w-auto flex flex-col md:flex-row items-center">
          <AgentCard agent={agent} index={index} />
          {index < agents.length - 1 && (
            <ChevronRight className="w-8 h-8 text-border-strong hidden md:block transition-colors duration-500"
              style={{
                color: agents[index+1].status !== 'idle' ? 'hsl(var(--primary))' : 'hsl(var(--border-strong))'
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
