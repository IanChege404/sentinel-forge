import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight text-text-primary">
          Settings
        </h1>
        <p className="text-text-secondary mt-1">
          Manage your account settings, API keys, and notifications.
        </p>
      </div>
      <Card className="bg-surface border-border-subtle min-h-[400px] flex items-center justify-center">
        <CardHeader className="text-center">
             <div className="mx-auto bg-elevated rounded-full p-3 w-fit">
                <Settings className="w-8 h-8 text-primary"/>
            </div>
          <CardTitle className="mt-4">Settings Page</CardTitle>
          <CardDescription>
            This section is under construction. You will be able to manage your preferences here soon.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
