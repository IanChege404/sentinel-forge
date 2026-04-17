import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, ShieldCheck, Mail, Briefcase, KeyRound } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight text-text-primary">
          Profile
        </h1>
        <p className="mt-1 text-text-secondary">
          Manage your operator identity and team access metadata.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border-subtle bg-surface lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl font-headline">
              <User className="h-5 w-5 text-primary" />
              Account Details
            </CardTitle>
            <CardDescription>Mock profile values for frontend handoff.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-md border border-border-subtle bg-inset p-3">
              <p className="text-xs text-text-tertiary">Full Name</p>
              <p className="font-medium text-text-primary">Alex Mercer</p>
            </div>
            <div className="rounded-md border border-border-subtle bg-inset p-3">
              <p className="text-xs text-text-tertiary">Role</p>
              <p className="font-medium text-text-primary">Security Engineer</p>
            </div>
            <div className="rounded-md border border-border-subtle bg-inset p-3">
              <p className="text-xs text-text-tertiary">Email</p>
              <p className="font-medium text-text-primary">alex.mercer@sentinelforge.ai</p>
            </div>
            <div className="rounded-md border border-border-subtle bg-inset p-3">
              <p className="text-xs text-text-tertiary">Team</p>
              <p className="font-medium text-text-primary">Forge Red Team</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border-subtle bg-surface">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl font-headline">
              <ShieldCheck className="h-5 w-5 text-primary" />
              Access Status
            </CardTitle>
            <CardDescription>Current environment and permissions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between rounded-md border border-border-subtle bg-inset px-3 py-2">
              <span className="text-sm text-text-secondary">Tenant</span>
              <Badge variant="outline" className="border-border-strong">Enterprise</Badge>
            </div>
            <div className="flex items-center justify-between rounded-md border border-border-subtle bg-inset px-3 py-2">
              <span className="text-sm text-text-secondary">GPU Tier</span>
              <Badge variant="outline" className="border-border-strong">AMD MI300X</Badge>
            </div>
            <div className="flex items-center justify-between rounded-md border border-border-subtle bg-inset px-3 py-2">
              <span className="text-sm text-text-secondary">Last Login</span>
              <span className="font-mono text-xs text-text-primary">2026-04-17 09:22 UTC</span>
            </div>
            <Button variant="outline" className="w-full border-border-strong">
              <KeyRound className="mr-2 h-4 w-4" />
              Rotate API Token (Mock)
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
