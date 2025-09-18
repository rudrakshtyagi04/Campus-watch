import DashboardHeader from '@/components/dashboard/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <div className="flex h-svh flex-col">
      <DashboardHeader />
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Manage your account and application settings here. This section is
              under development.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
