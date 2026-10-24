import React from 'react';

interface CircularGaugeProps {
  score: number;
  maxScore?: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
}

export const CircularGauge: React.FC<CircularGaugeProps> = ({
  score,
  maxScore = 100,
  size = 180,
  strokeWidth = 14,
  label = 'Overall Score',
  sublabel = 'Developing — Almost Job Ready'
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.min(Math.max(score / maxScore, 0), 1);
  const strokeDashoffset = circumference - percentage * circumference;

  // Determine pastel stroke color
  let strokeColor = '#8b5cf6'; // Lavender / Purple
  if (score >= 85) strokeColor = '#10b981'; // Mint Green
  else if (score >= 70) strokeColor = '#3b82f6'; // Pastel Blue
  else if (score >= 50) strokeColor = '#f59e0b'; // Soft Amber

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Track Circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#f1f5f9"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Indicator Arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2">
          <span className="text-4xl font-extrabold text-slate-800 tracking-tight">
            {score}
            <span className="text-xl font-medium text-slate-400">/{maxScore}</span>
          </span>
          {label && <span className="text-xs font-semibold text-purple-700 mt-0.5">{label}</span>}
        </div>
      </div>

      {sublabel && (
        <span className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-purple-50 text-purple-700 text-xs font-semibold rounded-full border border-purple-100">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
          {sublabel}
        </span>
      )}
    </div>
  );
};
