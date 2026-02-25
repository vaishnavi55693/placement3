import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

const SCORE = 72;
const MAX = 100;
const RADIUS = 70;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const OFFSET = CIRCUMFERENCE - (SCORE / MAX) * CIRCUMFERENCE;

export function OverallReadiness() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Overall Readiness</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center justify-center">
        <div className="relative w-48 h-48">
          <svg
            className="w-full h-full -rotate-90"
            viewBox="0 0 160 160"
          >
            <circle
              cx="80"
              cy="80"
              r={RADIUS}
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="12"
            />
            <circle
              cx="80"
              cy="80"
              r={RADIUS}
              fill="none"
              stroke="hsl(245, 58%, 51%)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={OFFSET}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-gray-900">
              {SCORE}
            </span>
            <span className="text-sm text-gray-500">Readiness Score</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
