import { LayoutDashboard } from 'lucide-react';
import {
  OverallReadiness,
  SkillBreakdown,
  ContinuePractice,
  WeeklyGoals,
  UpcomingAssessments,
} from '../components/dashboard';

export function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <LayoutDashboard className="w-8 h-8 text-primary-600" />
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <OverallReadiness />
        <SkillBreakdown />
        <ContinuePractice />
        <WeeklyGoals />
        <UpcomingAssessments />
      </div>
    </div>
  );
}
