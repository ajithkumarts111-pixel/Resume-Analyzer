'use client';

import { Zap, Brain, BarChart3 } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      icon: Zap,
      title: 'Paste Resume',
      description: 'Copy and paste your resume text into our analyzer',
    },
    {
      icon: Brain,
      title: 'AI Analyzes',
      description: 'Our AI instantly reviews formatting, keywords, and ATS compatibility',
    },
    {
      icon: BarChart3,
      title: 'Get Feedback',
      description: 'Receive detailed suggestions to improve your resume',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">How It Works</h2>
          <p className="text-slate-400 text-lg">3 simple steps to land more interviews</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative text-center group">
                {/* Connecting line (hidden on mobile) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-[60%] w-[40%] h-1 bg-gradient-to-r from-blue-500 to-transparent opacity-50" />
                )}

                {/* Icon circle */}
                <div className="mb-6 flex justify-center">
                  <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                </div>

                {/* Step number */}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-slate-950 border-2 border-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>

                {/* Text */}
                <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
