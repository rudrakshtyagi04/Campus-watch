import AbsencePrediction from '@/components/dashboard/absence-prediction';
import AttendanceTable from '@/components/dashboard/attendance-table';
import DashboardHeader from '@/components/dashboard/header';
import NotificationsPanel from '@/components/dashboard/notifications-panel';
import StatsCards from '@/components/dashboard/stats-cards';

export default function DashboardPage() {
  return (
    <div className="flex h-svh flex-col">
      <DashboardHeader />
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <StatsCards />
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <AttendanceTable />
          </div>
          <div className="space-y-8">
            <AbsencePrediction />
            <NotificationsPanel />
          </div>
        </div>
      </main>
    </div>
  );
}
