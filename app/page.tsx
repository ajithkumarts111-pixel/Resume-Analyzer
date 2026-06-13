'use client';

import { ResumeAnalyzer } from '@/components/ResumeAnalyzer';
import { HowItWorks } from '@/components/HowItWorks';

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-950">
      <ResumeAnalyzer />
      <HowItWorks />
    </main>
  );
}
