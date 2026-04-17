"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Rocket, FileUp, ToggleLeft, GitBranch } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function NewScanForm() {
  const [repoUrl, setRepoUrl] = useState("https://github.com/juiced-org/juiced");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoUrl) return;
    setIsLoading(true);
    // In a real app, this would call a server action to create a scan record
    const scanId = `scan_${Math.random().toString(36).substring(2, 9)}`;
    // Simulate API call delay
    setTimeout(() => {
      router.push(`/scan/${scanId}/live?repoUrl=${encodeURIComponent(repoUrl)}`);
    }, 500);
  };

  return (
    <Card className="bg-surface border-border-subtle">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-xl">
          <Rocket className="w-6 h-6 text-primary" />
          Start a New Scan
        </CardTitle>
        <CardDescription>
          Enter a public GitHub repository to begin your autonomous penetration test.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <GitBranch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-tertiary" />
            <Input
              type="text"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              placeholder="github.com/org/repo or paste a smart contract address"
              className="w-full font-mono !pl-10 h-12 text-base bg-inset border-border-strong focus:border-primary"
            />
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex w-full flex-col gap-3 text-sm text-text-secondary sm:w-auto sm:flex-row sm:items-center sm:gap-4">
                <Button variant="outline" type="button" className="w-full border-border-strong hover:border-primary hover:bg-elevated sm:w-auto">
                    <FileUp className="mr-2 h-4 w-4"/>
                    Upload a file
                </Button>
                <button
                  type="button"
                  className="flex min-h-11 items-center gap-2 rounded-md px-2 py-1 transition-colors hover:bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  onClick={() => {
                    toast({
                      variant: "info",
                      title: "Feature not available",
                      description: "Smart contract scanning will be enabled in a future update.",
                    });
                  }}
                >
                    <ToggleLeft className="w-5 h-5"/>
                    <span>Smart Contract Mode</span>
                </button>
            </div>
            <Button
              type="submit"
              disabled={!repoUrl || isLoading}
              className="w-full bg-primary px-8 py-6 text-base font-semibold text-primary-foreground hover:bg-primary/90 sm:w-auto"
            >
              {isLoading ? "Initiating..." : "Run Scan"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
