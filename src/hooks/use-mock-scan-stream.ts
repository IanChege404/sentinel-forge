"use client";

import { useState, useEffect } from "react";
import type { AgentState } from "@/lib/types";
import { useRouter } from "next/navigation";

export type LogEntry = {
  timestamp: string;
  agentId: AgentState["id"];
  message: string;
};

const AGENT_DEFS: Pick<AgentState, "id" | "name" | "model">[] = [
  { id: "scout", name: "Scout", model: "Llama 3.1 70B" },
  { id: "threat_modeler", name: "Threat Modeler", model: "Llama 3.1 70B" },
  { id: "exploit_chainer", name: "Exploit Chainer", model: "Llama 3.1 405B ★" },
  { id: "patch_agent", name: "Patch Agent", model: "Llama 3.1 70B" },
  { id: "report_agent", name: "Report Agent", model: "Llama 3.1 70B" },
];

type AgentEvent =
  | { time: number; type: "agent_started"; agentId: AgentState["id"] }
  | { time: number; type: "agent_log"; agentId: AgentState["id"]; message: string }
  | { time: number; type: "agent_complete"; agentId: AgentState["id"] }
  | { time: number; type: "scan_complete" };

const MOCK_EVENTS: AgentEvent[] = [
  { time: 0, type: "agent_started", agentId: "scout" },
  { time: 1000, type: "agent_log", agentId: "scout", message: "Initializing scan..." },
  { time: 2500, type: "agent_log", agentId: "scout", message: "Cloned repo in 1.2s — 847 files, 124k lines" },
  { time: 5000, type: "agent_log", agentId: "scout", message: "Detected: Python 3.11, FastAPI, SQLAlchemy, Web3.py" },
  { time: 8000, type: "agent_complete", agentId: "scout" },

  { time: 8000, type: "agent_started", agentId: "threat_modeler" },
  { time: 9500, type: "agent_log", agentId: "threat_modeler", message: "Building threat model..." },
  { time: 13000, type: "agent_log", agentId: "threat_modeler", message: "Building attack surface — 24 entry points identified" },
  { time: 18000, type: "agent_complete", agentId: "threat_modeler" },
  
  { time: 18000, type: "agent_started", agentId: "exploit_chainer" },
  { time: 20000, type: "agent_log", agentId: "exploit_chainer", message: "Loading Llama 3.1 405B context..." },
  { time: 25000, type: "agent_log", agentId: "exploit_chainer", message: "Beginning deep code analysis..." },
  { time: 30000, type: "agent_log", agentId: "exploit_chainer", message: "CRITICAL: SQL injection chain confirmed in auth/login.py:47" },
  { time: 36000, type: "agent_log", agentId: "exploit_chainer", message: "HIGH: Hardcoded AWS Secret Key found in config/settings.py:12" },
  { time: 42000, type: "agent_complete", agentId: "exploit_chainer" },

  { time: 42000, type: "agent_started", agentId: "patch_agent" },
  { time: 44000, type: "agent_log", agentId: "patch_agent", message: "Generated patch for finding #1 — tests passing" },
  { time: 48000, type: "agent_log", agentId: "patch_agent", message: "Generated patch for finding #2 — tests passing" },
  { time: 52000, type: "agent_complete", agentId: "patch_agent" },
  
  { time: 52000, type: "agent_started", agentId: "report_agent" },
  { time: 54000, type: "agent_log", agentId: "report_agent", message: "Generating CVSS scores and executive summary..." },
  { time: 58000, type: "agent_complete", agentId: "report_agent" },
  { time: 59000, type: "scan_complete" },
];


export const useMockScanStream = (scanId: string) => {
  const router = useRouter();
  const buildInitialAgents = (): AgentState[] =>
    AGENT_DEFS.map((def) => ({
      ...def,
      status: "idle" as const,
    }));

  const [agents, setAgents] = useState<AgentState[]>(buildInitialAgents());
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setAgents(buildInitialAgents());
    setLogs([]);
    setProgress(0);
    setIsComplete(false);

    const timeouts: NodeJS.Timeout[] = [];
    const startTime = Date.now();
    const totalDuration = MOCK_EVENTS[MOCK_EVENTS.length - 1].time;
    let redirectTimeout: NodeJS.Timeout | undefined;

    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      setProgress(Math.min(100, (elapsed / totalDuration) * 100));
    }, 100);

    const appendLog = (entry: LogEntry) => {
      setLogs((prev) => [...prev, entry]);
    };

    MOCK_EVENTS.forEach((event) => {
      const timeout = setTimeout(() => {
        const now = new Date();
        const timestamp = now.toLocaleTimeString();

        setAgents((prevAgents) => {
          const newAgents = [...prevAgents];
          if (event.type !== "scan_complete") {
            const agentIndex = newAgents.findIndex((a) => a.id === event.agentId);

            if (agentIndex !== -1) {
              if (event.type === 'agent_started') {
                newAgents[agentIndex] = {
                  ...newAgents[agentIndex],
                  status: 'active',
                  started_at: now.toISOString(),
                };
              }
              if (event.type === 'agent_log') {
                newAgents[agentIndex].current_action = event.message;
              }
              if (event.type === 'agent_complete') {
                newAgents[agentIndex] = {
                  ...newAgents[agentIndex],
                  status: 'complete',
                  completed_at: now.toISOString(),
                  current_action: 'Completed'
                };
              }
            }
          }
          return newAgents;
        });

        if (event.type === 'agent_log') {
            appendLog({
              timestamp,
              agentId: event.agentId,
              message: event.message,
            });
        }

        if (event.type === 'scan_complete') {
            setIsComplete(true);
          redirectTimeout = setTimeout(() => {
                router.push(`/scan/${scanId}/results`);
            }, 1500);
        }

        setProgress((event.time / totalDuration) * 100);

      }, event.time);
      timeouts.push(timeout);
    });

    return () => {
      timeouts.forEach(clearTimeout);
      if (redirectTimeout) clearTimeout(redirectTimeout);
      clearInterval(progressInterval);
    };
  }, [scanId, router]);

  return { agents, logs, progress, isComplete };
};
