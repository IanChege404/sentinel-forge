"use client";

import { useState } from "react";
import type { Finding } from "@/lib/types";
import { FindingCard } from "./finding-card";
import { ScrollArea } from "../ui/scroll-area";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import { getSeverityClass } from "@/lib/utils";

interface FindingsListProps {
  findings: Finding[];
  selectedFindingId?: string;
  onSelectFinding: (findingId: string) => void;
}

const severityFilters = ["All", "CRITICAL", "HIGH", "MEDIUM"] as const;

export function FindingsList({ findings, selectedFindingId, onSelectFinding }: FindingsListProps) {
  const [filter, setFilter] = useState<typeof severityFilters[number]>("All");
  
  const filteredFindings = findings
    .filter(f => filter === 'All' || f.severity === filter)
    .sort((a, b) => b.cvss_score - a.cvss_score);

  return (
    <div className="h-full flex flex-col bg-surface">
      <div className="p-4 border-b border-border-subtle">
        <h2 className="text-lg font-semibold font-headline mb-4">
          {filteredFindings.length} Findings
        </h2>
        <Tabs value={filter} onValueChange={(value) => setFilter(value as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-inset">
                {severityFilters.map(sev => (
                    <TabsTrigger key={sev} value={sev} className="text-xs data-[state=active]:shadow-none data-[state=active]:bg-elevated">
                        {sev}
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
      </div>
      <ScrollArea className="flex-grow">
        <div className="p-2 space-y-2">
          {filteredFindings.map((finding) => (
            <FindingCard
              key={finding.id}
              finding={finding}
              isSelected={finding.id === selectedFindingId}
              onSelect={onSelectFinding}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
