import React from 'react';
import {
  GaugeIcon,
  RefreshIcon,
  ArrowRightIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  SparkIcon,
  CodeIcon,
  AtomIcon,
  MathIcon,
  FlameIcon
} from './Icons';
import { sounds } from './AudioService';

export default function ScreenMastery({
  topics,
  totalSprints,
  streakDays = 5,
  onPracticeTopic,
  onResetDemoData
}) {
  // Live Syllabus Readiness calculation: average across all topics
  const averageMastery = topics.length > 0
    ? Math.round(topics.reduce((sum, t) => sum + t.confidence, 0) / topics.length)
    : 0;

  // Weak topics (<70% confidence), sorted lowest to highest
  const weakTopics = topics
    .filter((t) => t.confidence < 70)
    .sort((a, b) => a.confidence - b.confidence);

  // Subject-wise calculations
  const subjects = ['Computer Science', 'Physics', 'Mathematics'];
  const subjectStats = subjects.map((subj) => {
    const subjTopics = topics.filter((t) => t.subject === subj);
    const avg = subjTopics.length > 0
      ? Math.round(subjTopics.reduce((acc, t) => acc + t.confidence, 0) / subjTopics.length)
      : 0;
    return {
      name: subj,
      topicsCount: subjTopics.length,
      average: avg
    };
  });

  // Circular gauge SVG parameters
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - averageMastery / 100);

  const getSubjectIcon = (subject) => {
    switch (subject) {
      case 'Physics':
        return <AtomIcon className="w-3.5 h-3.5 text-violet-400" />;
      case 'Mathematics':
        return <MathIcon className="w-3.5 h-3.5 text-teal-400" />;
      default:
        return <CodeIcon className="w-3.5 h-3.5 text-cyan-400" />;
    }
  };

  const getSubjectBarGradient = (subject) => {
    switch (subject) {
      case 'Physics':
        return 'from-violet-500 via-purple-500 to-indigo-500';
      case 'Mathematics':
        return 'from-teal-400 via-emerald-400 to-cyan-400';
      default:
        return 'from-cyan-400 via-indigo-500 to-blue-500';
    }
  };

  const getBenchmarkLabel = (score) => {
    if (score >= 80) return 'Top 0.5% JEE Elite Tier';
    if (score >= 65) return '99th Percentile Trajectory';
    if (score >= 50) return 'Solid Core Foundation';
    return 'Building Exam Readiness';
  };

  return (
    <div className="flex flex-col min-h-full pb-24">
      {/* Top Header */}
      <header className="sticky top-0 z-20 px-4 py-3 bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 ring-1 ring-emerald-400/30">
            <GaugeIcon className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-tight">Mastery Tracker</h1>
            <p className="text-[10px] text-slate-400">Live Analytics &amp; Weak-Topic Radar</p>
          </div>
        </div>

        {/* Subtle "Reset Demo Data" Button */}
        <button
          onClick={() => {
            sounds.click();
            if (window.confirm('Reset demo data to initial state?')) {
              onResetDemoData();
            }
          }}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 text-[11px] font-medium text-slate-400 hover:text-slate-200 border border-slate-700 transition-colors"
          title="Restore initial 3 cards and demo state"
        >
          <RefreshIcon className="w-3 h-3 text-slate-400" />
          <span>Reset Demo</span>
        </button>
      </header>

      <div className="p-4 space-y-4">
        {/* Animated Circular Readiness Score Gauge Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-800/90 via-slate-800/60 to-slate-900/90 border border-slate-700/70 p-5 shadow-2xl backdrop-blur-md">
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-16 -right-16 w-44 h-44 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-44 h-44 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Circular Gauge */}
            <div className="relative w-44 h-44 flex items-center justify-center my-1">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 150 150">
                {/* Background Ring Track */}
                <circle
                  cx="75"
                  cy="75"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="10"
                  className="text-slate-800/90 fill-none"
                />
                {/* Animated Gradient Gauge */}
                <circle
                  cx="75"
                  cy="75"
                  r={radius}
                  stroke="url(#masteryGradient)"
                  strokeWidth="10"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="fill-none transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="masteryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="50%" stopColor="#818cf8" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Center Readout */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-4xl font-extrabold text-white tracking-tight tabular-nums">
                  {averageMastery}%
                </span>
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mt-0.5">
                  Readiness Index
                </span>
              </div>
            </div>

            {/* Benchmark Pill */}
            <div className="mt-1 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-[11px] font-semibold text-indigo-300 flex items-center gap-1.5 shadow-sm">
              <SparkIcon className="w-3.5 h-3.5 text-indigo-400" />
              <span>{getBenchmarkLabel(averageMastery)}</span>
            </div>

            {/* 3 Metric Summary Tiles */}
            <div className="grid grid-cols-3 gap-2 w-full mt-4 pt-3 border-t border-slate-700/60">
              <div className="rounded-xl bg-slate-900/60 border border-slate-700/50 p-2.5 text-center">
                <span className="text-[10px] text-slate-400 block font-medium">Sprints Logged</span>
                <span className="text-base font-mono font-bold text-emerald-400 mt-0.5 block">
                  {totalSprints}
                </span>
              </div>

              <div className="rounded-xl bg-slate-900/60 border border-slate-700/50 p-2.5 text-center">
                <span className="text-[10px] text-slate-400 block font-medium">Weak Topics</span>
                <span className="text-base font-mono font-bold text-amber-400 mt-0.5 block">
                  {weakTopics.length}
                </span>
              </div>

              <div className="rounded-xl bg-slate-900/60 border border-slate-700/50 p-2.5 text-center">
                <span className="text-[10px] text-slate-400 block font-medium">Study Streak</span>
                <div className="flex items-center justify-center gap-1 mt-0.5">
                  <FlameIcon className="w-3.5 h-3.5 text-orange-400" />
                  <span className="text-base font-mono font-bold text-orange-400">
                    {streakDays}d
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subject-Wise Mastery Progress Bars */}
        <div className="rounded-2xl bg-slate-800/80 border border-slate-700/70 p-4 space-y-3.5 shadow-xl">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Subject-Wise Syllabus Health
            </h2>
            <span className="text-[10px] text-slate-400">Live averages</span>
          </div>

          <div className="space-y-3">
            {subjectStats.map((subj) => (
              <div key={subj.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    {getSubjectIcon(subj.name)}
                    <span className="font-semibold text-slate-200">{subj.name}</span>
                    <span className="text-[10px] text-slate-500 font-mono">
                      ({subj.topicsCount} topic{subj.topicsCount !== 1 ? 's' : ''})
                    </span>
                  </div>
                  <span className="font-mono font-bold text-slate-300">{subj.average}%</span>
                </div>

                <div className="w-full h-2 bg-slate-950/80 rounded-full overflow-hidden border border-slate-700/60 p-0.5">
                  <div
                    className={`h-full bg-gradient-to-r ${getSubjectBarGradient(
                      subj.name
                    )} rounded-full transition-all duration-700 ease-out`}
                    style={{ width: `${subj.average}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weak Topics to Revisit Section */}
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <AlertTriangleIcon className="w-4 h-4 text-amber-400" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Weak Topics to Revisit
              </h2>
            </div>
            <span className="text-[10px] font-mono text-slate-400">&lt; 70% Mastery</span>
          </div>

          {weakTopics.length === 0 ? (
            <div className="rounded-2xl bg-emerald-950/30 border border-emerald-500/40 p-4 text-center space-y-1 shadow-lg">
              <CheckCircleIcon className="w-6 h-6 text-emerald-400 mx-auto" />
              <h3 className="text-xs font-bold text-emerald-300">
                🎉 All topics above 70%!
              </h3>
              <p className="text-[11px] text-slate-400">
                Outstanding syllabus mastery across Physics, Math &amp; CS.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {weakTopics.map((topic) => (
                <div
                  key={topic.id}
                  className="rounded-2xl bg-slate-800/70 border border-slate-700/60 p-3.5 flex items-center justify-between gap-3 shadow-md hover:border-indigo-500/50 transition-all"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-medium text-slate-400">
                        {topic.subject}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold">
                        {topic.confidence}%
                      </span>
                    </div>
                    <h3 className="text-xs font-semibold text-white truncate">
                      {topic.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => {
                      sounds.click();
                      onPracticeTopic(topic.id);
                    }}
                    className="shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all active:scale-95"
                  >
                    <span>Practice</span>
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
