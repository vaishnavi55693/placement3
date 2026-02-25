import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

const COMPLETED = 3;
const TOTAL = 10;
const PERCENT = (COMPLETED / TOTAL) * 100;

export function ContinuePractice() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Continue Practice</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="font-medium text-gray-900">Dynamic Programming</p>
          <p className="text-sm text-gray-500 mt-1">
            {COMPLETED}/{TOTAL} problems completed
          </p>
        </div>

        <div className="w-full bg-gray-100 rounded-full h-2.5">
          <div
            className="bg-primary-500 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${PERCENT}%` }}
          />
        </div>

        <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white font-medium rounded-lg hover:bg-primary-600 transition-colors duration-200 text-sm">
          Continue
          <ArrowRight className="w-4 h-4" />
        </button>
      </CardContent>
    </Card>
  );
}
