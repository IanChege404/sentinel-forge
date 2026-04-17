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
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-sm text-text-secondary">
                <Button variant="outline" type="button" className="border-border-strong hover:bg-elevated hover:border-primary">
                    <FileUp className="mr-2 h-4 w-4"/>
                    Upload a file
                </Button>
                <div
                  className="flex items-center gap-2 cursor-pointer"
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
                </div>
            </div>
            <Button
              type="submit"
              disabled={!repoUrl || isLoading}
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base px-8 py-6"
            >
              {isLoading ? "Initiating..." : "Run Scan"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
