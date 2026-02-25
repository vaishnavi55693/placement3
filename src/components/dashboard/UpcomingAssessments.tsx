import { Calendar, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

const assessments = [
  {
    id: 1,
    title: 'DSA Mock Test',
    day: 'Tomorrow',
    time: '10:00 AM',
  },
  {
    id: 2,
    title: 'System Design Review',
    day: 'Wed',
    time: '2:00 PM',
  },
  {
    id: 3,
    title: 'HR Interview Prep',
    day: 'Friday',
    time: '11:00 AM',
  },
];

export function UpcomingAssessments() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Assessments</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="divide-y divide-gray-100">
          {assessments.map((item) => (
            <li key={item.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
              <div>
                <p className="font-medium text-gray-900">{item.title}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="inline-flex items-center gap-1 text-sm text-gray-500">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.day}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm text-gray-500">
                    <Clock className="w-3.5 h-3.5" />
                    {item.time}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
