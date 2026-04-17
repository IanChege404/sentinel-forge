import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight text-text-primary">
          Reports
        </h1>
        <p className="text-text-secondary mt-1">
          Download and manage your executive security reports.
        </p>
      </div>
       <Card className="bg-surface border-border-subtle min-h-[400px] flex items-center justify-center">
        <CardHeader className="text-center">
             <div className="mx-auto bg-elevated rounded-full p-3 w-fit">
                <FileText className="w-8 h-8 text-primary"/>
            </div>
          <CardTitle className="mt-4">Reports Page</CardTitle>
          <CardDescription>
            This section is under construction. Generated PDF reports will be available for download here.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
