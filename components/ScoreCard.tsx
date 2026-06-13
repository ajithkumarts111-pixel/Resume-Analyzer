'use client';

interface ScoreCardProps {
  label: string;
  percentage: number;
}

export function ScoreCard({ label, percentage }: ScoreCardProps) {
  // Determine color based on percentage
  let barColor = 'bg-green-500';
  if (percentage < 60) barColor = 'bg-red-500';
  else if (percentage < 75) barColor = 'bg-amber-500';

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <p className="text-sm font-medium text-slate-300">{label}</p>
        <p className="text-sm font-semibold text-white">{percentage}%</p>
      </div>
      <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${barColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
