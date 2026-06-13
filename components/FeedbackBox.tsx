'use client';

import { CheckCircle, XCircle } from 'lucide-react';

interface FeedbackItem {
  text: string;
  isPositive: boolean;
}

interface FeedbackBoxProps {
  title: string;
  items: FeedbackItem[];
}

export function FeedbackBox({ title, items }: FeedbackBoxProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex gap-3 items-start">
            {item.isPositive ? (
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            )}
            <p className="text-sm text-slate-300">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
