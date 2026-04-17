"use client";

import type { Finding } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { SeverityBadge } from "../ui/severity-badge";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { ExploitChain } from "./exploit-chain";
import { CodeDiff } from "./code-diff";
import { Link2 } from "lucide-react";

interface FindingDetailPanelProps {
  finding: Finding;
}

export function FindingDetailPanel({ finding }: FindingDetailPanelProps) {
  return (
    <ScrollArea className="h-full bg-surface">
      <div className="p-4 sm:p-6">
        <CardHeader className="px-0 pt-0">
          <div className="flex justify-between items-start mb-2">
            <SeverityBadge severity={finding.severity} />
            <Badge variant="outline" className="font-mono text-sm border-border-strong">
              CVSS {finding.cvss_score.toFixed(1)}
            </Badge>
          </div>
          <CardTitle className="text-2xl font-headline">{finding.title}</CardTitle>
          <CardDescription className="text-base">{finding.type}</CardDescription>
        </CardHeader>
        
        <Tabs defaultValue="overview" className="w-full mt-4">
          <div className="overflow-x-auto pb-1">
            <TabsList className="w-max min-w-full sm:w-auto">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="exploit">Exploit Chain</TabsTrigger>
              <TabsTrigger value="patch">Patch</TabsTrigger>
              <TabsTrigger value="references">References</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="overview" className="mt-6">
            <div className="space-y-6">
                <Card className="bg-inset border-border-subtle">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold">Description</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-text-secondary">{finding.description}</p>
                    </CardContent>
                </Card>
                 <Card className="bg-inset border-border-subtle">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold">Details</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                        <div>
                            <p className="text-text-tertiary">File Path</p>
                        <p className="font-mono text-text-primary break-all">{finding.file_path}:{finding.line_number}</p>
                        </div>
                        <div>
                            <p className="text-text-tertiary">Agent Confidence</p>
                            <p className="font-mono text-text-primary">{finding.agent_confidence}%</p>
                        </div>
                        <div>
                            <p className="text-text-tertiary">OWASP Category</p>
                            <p className="font-mono text-text-primary">{finding.owasp}</p>
                        </div>
                         <div>
                            <p className="text-text-tertiary">CWE ID</p>
                            <p className="font-mono text-text-primary">{finding.cwe_id}</p>
                        </div>
                        <div className="sm:col-span-2">
                            <p className="text-text-tertiary">CVSS Vector</p>
                          <p className="font-mono text-text-primary text-xs break-all">{finding.cvss_vector}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
          </TabsContent>

          <TabsContent value="exploit" className="mt-6">
            <ExploitChain exploitChain={finding.exploit_chain} />
          </TabsContent>

          <TabsContent value="patch" className="mt-6">
            <CodeDiff patch={finding.patch} />
          </TabsContent>
          
          <TabsContent value="references" className="mt-6">
             <div className="space-y-6">
                <Card className="bg-inset border-border-subtle">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold">External References</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            {finding.references.map((ref, i) => (
                                <li key={i}>
                                <a href={ref} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 break-all text-primary hover:underline hover:bg-primary/10 p-1 rounded-md transition-colors font-mono text-sm">
                                  <Link2 className="w-4 h-4 shrink-0 mt-0.5"/>
                                  <span>{ref}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
                <Card className="bg-inset border-border-subtle">
                    <CardHeader>
                        <CardTitle className="text-lg font-semibold">Classification</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                        <div className="flex gap-2">
                            <p className="w-24 text-text-tertiary">OWASP:</p>
                            <p className="font-mono text-text-primary">{finding.owasp}</p>
                        </div>
                        <div className="flex gap-2">
                            <p className="w-24 text-text-tertiary">CWE ID:</p>
                            <p className="font-mono text-text-primary">{finding.cwe_id}</p>
                        </div>
                    </CardContent>
                </Card>
             </div>
          </TabsContent>
        </Tabs>
      </div>
    </ScrollArea>
  );
}
