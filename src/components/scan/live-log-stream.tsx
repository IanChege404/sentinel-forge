"use client";

import { useEffect, useRef } from 'react';
import type { LogEntry } from "@/hooks/use-mock-scan-stream";
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../ui/scroll-area';

interface LiveLogStreamProps {
  logs: LogEntry[];
}

const agentColorMap: { [key: string]: string } = {
  scout: 'bg-agent-scout/20 text-agent-scout border-agent-scout/30',
  threat_modeler: 'bg-agent-threat/20 text-agent-threat border-agent-threat/30',
  exploit_chainer: 'bg-agent-exploit/20 text-agent-exploit border-agent-exploit/30',
  patch_agent: 'bg-agent-patch/20 text-agent-patch border-agent-patch/30',
  report_agent: 'bg-agent-report/20 text-agent-report border-agent-report/30',
};

export function LiveLogStream({ logs }: LiveLogStreamProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if(viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [logs]);

  return (
    <div className="h-full bg-inset rounded-lg p-4 font-mono text-xs text-text-secondary relative">
       <div className="absolute right-4 top-4 text-xs text-text-tertiary">{logs.length} events</div>
       <ScrollArea className="h-full w-full" ref={scrollAreaRef}>
        <div className="space-y-2 pr-4">
            {logs.map((log, index) => {
              const isCritical = log.message.toLowerCase().includes('critical');
              return (
                <div key={index} className="flex flex-wrap items-start gap-2 md:flex-nowrap md:gap-3 animate-in fade-in duration-500">
                    <span className="shrink-0 text-text-tertiary">{log.timestamp}</span>
                    <Badge variant="outline" className={cn("capitalize shrink-0 text-center justify-center", agentColorMap[log.agentId])}>
                        {log.agentId.replace('_', ' ')}
                    </Badge>
                    <p className={cn("min-w-0 flex-1 text-text-primary whitespace-pre-wrap break-words", isCritical && "text-critical")}>{log.message}</p>
                </div>
              );
            })}
        </div>
      </ScrollArea>
    </div>
  );
}
