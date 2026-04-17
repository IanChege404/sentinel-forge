import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield } from "lucide-react";

export default function ScansPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight text-text-primary">
          All Scans
        </h1>
        <p className="text-text-secondary mt-1">
          Browse and manage all your past and ongoing security scans.
        </p>
      </div>
      <Card className="bg-surface border-border-subtle min-h-[400px] flex items-center justify-center">
        <CardHeader className="text-center">
            <div className="mx-auto bg-elevated rounded-full p-3 w-fit">
                <Shield className="w-8 h-8 text-primary"/>
            </div>
          <CardTitle className="mt-4">All Scans Page</CardTitle>
          <CardDescription>
            This section is under construction. Soon you will find a full, filterable list of all your scans here.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
