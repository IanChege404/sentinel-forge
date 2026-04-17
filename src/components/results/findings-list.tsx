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
}

const severityOrder = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];
const severityFilters = ["All", ...severityOrder] as const;

export function FindingsList({ findings, selectedFindingId }: FindingsListProps) {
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
            <TabsList className="grid w-full grid-cols-5 bg-inset">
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
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
