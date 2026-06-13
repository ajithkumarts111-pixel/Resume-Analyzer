'use client';

interface KeywordTagsProps {
  keywords: string[];
}

export function KeywordTags({ keywords }: KeywordTagsProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-white">Top Missing Keywords</h3>
      <div className="flex flex-wrap gap-2">
        {keywords.map((keyword, index) => (
          <span
            key={index}
            className="px-3 py-1.5 bg-slate-800 text-slate-200 text-sm rounded-full border border-slate-700 hover:bg-slate-700 transition-colors"
          >
            + {keyword}
          </span>
        ))}
      </div>
    </div>
  );
}
