'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { CircularProgress } from './CircularProgress';
import { ScoreCard } from './ScoreCard';
import { FeedbackBox } from './FeedbackBox';
import { KeywordTags } from './KeywordTags';

export function ResumeAnalyzer() {
  const [resumeText, setResumeText] = useState('');
  const [jobRole, setJobRole] = useState('Software Engineer');
  const [showResults, setShowResults] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [copied, setCopied] = useState(false);

  const jobRoles = [
    'Software Engineer',
    'Frontend Developer',
    'Full Stack Developer',
    'Data Analyst',
    'Product Manager',
  ];

  // Mock analysis data
  const mockResults = {
    overallScore: 73,
    categoryScores: [
      { label: 'Keywords Match', percentage: 68 },
      { label: 'Formatting', percentage: 85 },
      { label: 'Experience Clarity', percentage: 71 },
      { label: 'ATS Compatibility', percentage: 60 },
    ],
    whatWorking: [
      { text: 'Strong technical skills section with relevant keywords', isPositive: true },
      { text: 'Clear chronological work experience listing', isPositive: true },
      { text: 'Good use of action verbs in job descriptions', isPositive: true },
    ],
    needsImprovement: [
      { text: 'Add more industry-specific keywords for ATS scanning', isPositive: false },
      { text: 'Include quantifiable achievements (metrics, percentages)', isPositive: false },
      { text: 'Improve spacing and formatting consistency', isPositive: false },
    ],
    rewrittenSummary: `Results-driven Software Engineer with 5+ years of experience building scalable web applications using React, Node.js, and cloud technologies. Proven track record of delivering high-impact features that increased user engagement by 40% and reduced page load times by 35%. Skilled in full-stack development, system design, and leading cross-functional teams. Passionate about clean code, mentoring junior developers, and staying current with emerging technologies.`,
    missingKeywords: [
      'Kubernetes',
      'Docker',
      'GraphQL',
      'Microservices',
      'CI/CD',
      'AWS',
      'TypeScript',
      'Agile',
    ],
  };

  const handleAnalyze = () => {
    if (!resumeText.trim()) {
      alert('Please paste your resume text');
      return;
    }

    setIsAnalyzing(true);
    // Simulate API call delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 1500);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(mockResults.rewrittenSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Get Your Resume Reviewed by AI in 10 Seconds
          </h1>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto">
            Paste your resume, get instant feedback, land more interviews
          </p>
        </div>
      </section>

      {/* Input Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-900">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {/* Resume Input */}
            <div className="space-y-2">
              <label htmlFor="resume" className="block text-sm font-medium text-slate-200">
                Paste your resume text here
              </label>
              <textarea
                id="resume"
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Copy and paste your entire resume content here..."
                className="w-full h-48 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none"
              />
            </div>

            {/* Job Role Dropdown */}
            <div className="space-y-2">
              <label htmlFor="role" className="block text-sm font-medium text-slate-200">
                Analyzing for role
              </label>
              <select
                id="role"
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              >
                {jobRoles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            {/* Analyze Button */}
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !resumeText?.trim()}
              className={`w-full py-3.5 rounded-lg font-semibold text-white transition-all duration-300 ${
                isAnalyzing || !resumeText?.trim()
                  ? 'bg-slate-700 cursor-not-allowed opacity-50'
                  : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
              }`}
            >
              {isAnalyzing ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-blue-300 border-t-white rounded-full animate-spin" />
                  Analyzing your resume...
                </span>
              ) : (
                'Analyze My Resume'
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Results Section */}
      {showResults && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 animate-in fade-in duration-500">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Overall Score */}
            <div className="bg-slate-900 rounded-xl p-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-8">Your Resume Score</h2>
              <CircularProgress score={mockResults.overallScore} />
            </div>

            {/* Category Scores */}
            <div className="bg-slate-900 rounded-xl p-8 space-y-6">
              <h2 className="text-2xl font-bold text-white">Category Breakdown</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {mockResults.categoryScores.map((score, index) => (
                  <ScoreCard key={index} label={score.label} percentage={score.percentage} />
                ))}
              </div>
            </div>

            {/* Feedback Section */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-900 rounded-xl p-8">
                <FeedbackBox
                  title="✓ What&apos;s Working"
                  items={mockResults.whatWorking}
                />
              </div>
              <div className="bg-slate-900 rounded-xl p-8">
                <FeedbackBox
                  title="✕ Needs Improvement"
                  items={mockResults.needsImprovement}
                />
              </div>
            </div>

            {/* Rewritten Summary */}
            <div className="bg-slate-900 rounded-xl p-8 space-y-4">
              <h3 className="text-lg font-semibold text-white">Rewritten Summary</h3>
              <p className="text-slate-300 leading-relaxed">
                {mockResults.rewrittenSummary}
              </p>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Missing Keywords */}
            <div className="bg-slate-900 rounded-xl p-8">
              <KeywordTags keywords={mockResults.missingKeywords} />
            </div>

            {/* Pro CTA */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-2">Want a full detailed report?</h3>
              <p className="text-blue-100 mb-6">Get Pro access for in-depth analysis and recommendations</p>
              <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors">
                Get Pro for ₹99
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
