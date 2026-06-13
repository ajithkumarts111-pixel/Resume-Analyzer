'use client';

interface CircularProgressProps {
  score: number;
  maxScore?: number;
}

export function CircularProgress({ score, maxScore = 100 }: CircularProgressProps) {
  const percentage = (score / maxScore) * 100;
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // Determine color based on score
  let color = '#10b981'; // green
  if (score < 60) color = '#ef4444'; // red
  else if (score < 75) color = '#f59e0b'; // amber

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        {/* Background circle */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#334155"
            strokeWidth="3"
          />
          {/* Animated progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>
        {/* Score text in center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-4xl font-bold text-white">{score}</p>
            <p className="text-sm text-slate-400">/100</p>
          </div>
        </div>
      </div>
    </div>
  );
}
