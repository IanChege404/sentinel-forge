"use client";

import type { CodeDiff as CodeDiffType } from "@/lib/types";
import { Button } from "../ui/button";
import { Copy } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface CodeDiffProps {
  patch: CodeDiffType;
}

function DiffView({ before, after }: { before: string, after: string }) {
  const beforeLines = before.split('\n');
  const afterLines = after.split('\n');
  const afterLinesSet = new Set(afterLines);

  const lines = beforeLines.map(line => ({
    text: line,
    type: afterLinesSet.has(line) ? 'common' : 'removed'
  }));

  afterLines.forEach((line, index) => {
    if (!beforeLines.includes(line)) {
      let inserted = false;
      for (let i = lines.length - 1; i >= 0; i--) {
        if (lines[i].text === afterLines[index - 1] && lines[i].type !== 'added') {
          lines.splice(i + 1, 0, { text: line, type: 'added' });
          inserted = true;
          break;
        }
      }
      if (!inserted) {
        lines.push({ text: line, type: 'added' });
      }
    }
  });

  return (
    <div className="bg-inset rounded-lg border border-border-subtle overflow-hidden">
      <div className="p-3 font-mono text-xs text-text-secondary overflow-x-auto">
        <pre><code>
          {lines.map((line, i) => {
            const isAdded = line.type === 'added';
            const isRemoved = line.type === 'removed';
            return (
              <div key={i} className={cn(
                  "flex",
                  isAdded && "bg-primary/10",
                  isRemoved && "bg-critical/10",
              )}>
                <span className="w-8 select-none text-right text-text-tertiary">{i + 1}</span>
                <span className={cn(
                  "w-4 select-none text-center",
                  isAdded && "text-primary",
                  isRemoved && "text-critical",
                )}>
                  {isAdded ? '+' : isRemoved ? '-' : ' '}
                </span>
                <span className={cn(
                    isAdded && "text-primary",
                    isRemoved && "text-critical",
                )}>{line.text}</span>
              </div>
            )
          })}
        </code></pre>
      </div>
    </div>
  );
}


export function CodeDiff({ patch }: CodeDiffProps) {
  const { toast } = useToast();

  const handleCopyPatch = () => {
    navigator.clipboard.writeText(patch.after);
    toast({
        variant: "success",
        title: "Success",
        description: "Patch code copied to clipboard.",
    });
  }

  const handleOpenPR = () => {
      toast({
        variant: "info",
        title: "Coming Soon!",
        description: "Pull request creation will be available in a future update.",
      })
  }

  return (
    <div className="space-y-6">
        <Card className="bg-inset border-border-subtle">
            <CardHeader>
                <CardTitle className="text-lg font-semibold">Suggested Patch</CardTitle>
                <CardDescription>
                    Lines marked with a <span className="font-mono text-critical font-bold">-</span> are removed, and lines with a <span className="font-mono text-primary font-bold">+</span> are added.
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <DiffView before={patch.before} after={patch.after} />
            </CardContent>
        </Card>

        <Card className="bg-inset border-border-subtle">
            <CardHeader>
                <CardTitle className="text-lg font-semibold">Patch Explanation</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-text-secondary">{patch.explanation}</p>
            </CardContent>
        </Card>
        
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto" onClick={handleCopyPatch}>
                <Copy className="mr-2 h-4 w-4"/>
                Copy Full Patch
            </Button>
           <Button variant="outline" className="w-full border-border-strong sm:w-auto" onClick={handleOpenPR}>
                Create Pull Request
            </Button>
        </div>
    </div>
  );
}
