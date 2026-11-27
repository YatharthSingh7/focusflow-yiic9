import React, { useState } from 'react';
import {
  SparkIcon,
  FlameIcon,
  ZapIcon,
  PlusIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  AlertTriangleIcon,
  CodeIcon,
  AtomIcon,
  MathIcon
} from './Icons';
import { SUBJECT_PRESETS } from '../data/initialData';
import { sounds } from './AudioService';

export default function ScreenSprint({
  topics,
  onSelectTopic,
  onAddTopic,
  isSortedWeakest,
  setIsSortedWeakest,
  totalSprints,
  dailyGoal = 3,
  streakDays = 5,
  examDaysLeft = 18
}) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('Computer Science');
  const [formError, setFormError] = useState('');

  // Sprints completed today calculation
  const completedCount = topics.filter(t => t.completedToday).length;
  const progressPercent = Math.min(100, Math.round((completedCount / dailyGoal) * 100));

  // Display topics with optional "Weakest First" sort
  const displayTopics = [...topics].sort((a, b) => {
    if (isSortedWeakest) {
      return a.confidence - b.confidence;
    }
    return 0; // maintain default queue order
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setFormError('Please enter a topic title');
      return;
    }

    sounds.click();
    onAddTopic({
      title: newTitle.trim(),
      subject: newSubject
    });

    setNewTitle('');
    setFormError('');
    setIsFormOpen(false);
  };

  const handlePresetSelect = (preset) => {
    setNewTitle(preset.title);
    setFormError('');
  };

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

  const getSubjectBadgeStyle = (subject) => {
    switch (subject) {
      case 'Physics':
        return 'bg-violet-500/15 text-violet-300 border-violet-500/30';
      case 'Mathematics':
        return 'bg-teal-500/15 text-teal-300 border-teal-500/30';
      default:
        return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30';
    }
  };

  const getConfidenceBarColor = (conf) => {
    if (conf >= 70) return 'from-emerald-500 to-teal-400';
    if (conf >= 45) return 'from-amber-500 to-yellow-400';
    return 'from-rose-500 to-amber-500';
  };

  const getPriorityBadgeStyle = (topic) => {
    if (topic.completedToday) {
      return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
    }
    if (topic.confidence < 40) {
      return 'bg-rose-500/15 text-rose-300 border-rose-500/30';
    }
    return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
  };

  return (
    <div className="flex flex-col min-h-full pb-20">
      {/* Sticky Glassmorphic Header */}
      <header className="sticky top-0 z-20 px-4 py-3 bg-slate-900/85 backdrop-blur-md border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 ring-1 ring-indigo-400/30">
            <SparkIcon className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-sm tracking-tight text-white">FocusFlow</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-medium">
                AI Sprint
              </span>
            </div>
            <p className="text-[10px] text-slate-400">Class 12 &amp; JEE Entrance</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Exam Countdown Pill */}
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800/90 border border-slate-700/80 text-xs font-medium text-slate-300 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
            <span>{examDaysLeft}d Left</span>
          </div>

          {/* Streak Badge */}
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/40 text-xs font-semibold text-amber-300 shadow-sm">
            <FlameIcon className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
            <span>{streakDays}d Streak</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="p-4 space-y-4">
        {/* Hero Card: Daily Sprint Goal */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-slate-800/90 to-slate-900/90 border border-slate-700/70 p-4 shadow-xl shadow-slate-950/40 backdrop-blur-sm">
          {/* Ambient Glow */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-28 h-28 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-semibold tracking-wider uppercase text-indigo-400">
                  Target Roadmap
                </span>
                <h2 className="text-base font-bold text-white tracking-tight">Daily Sprint Goal</h2>
              </div>
              <div className="text-right">
                <span className="text-lg font-mono font-bold text-emerald-400">
                  {completedCount} / {dailyGoal}
                </span>
                <span className="text-xs text-slate-400 block -mt-0.5">Sprints Done</span>
              </div>
            </div>

            {/* Animated Emerald Progress Bar */}
            <div className="space-y-1.5">
              <div className="w-full h-2.5 bg-slate-950/80 rounded-full overflow-hidden border border-slate-700/60 p-0.5">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 rounded-full transition-all duration-700 ease-out shadow-sm shadow-emerald-500/50"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[11px] text-slate-400">
                <span>
                  {progressPercent === 100
                    ? '🎉 Goal Reached! Over-mastery unlocked'
                    : `${dailyGoal - completedCount} sprint${dailyGoal - completedCount > 1 ? 's' : ''} left for peak daily retention`}
                </span>
                <span className="font-mono font-medium text-slate-300">{progressPercent}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls Bar */}
        <div className="flex items-center justify-between gap-2 pt-1">
          {/* Sort Weakest First Toggle */}
          <button
            onClick={() => {
              sounds.click();
              setIsSortedWeakest(!isSortedWeakest);
            }}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 border ${
              isSortedWeakest
                ? 'bg-indigo-600/25 text-indigo-300 border-indigo-500/60 shadow-sm shadow-indigo-500/20 ring-1 ring-indigo-500/40'
                : 'bg-slate-800/80 text-slate-300 border-slate-700/70 hover:bg-slate-800 hover:border-slate-600'
            }`}
          >
            <ZapIcon className={`w-3.5 h-3.5 ${isSortedWeakest ? 'text-indigo-400 fill-indigo-400' : 'text-slate-400'}`} />
            <span>Sort Weakest First</span>
            {isSortedWeakest && (
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse ml-0.5" />
            )}
          </button>

          {/* Add Topic Toggle */}
          <button
            onClick={() => {
              sounds.click();
              setIsFormOpen(!isFormOpen);
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800/90 text-indigo-300 hover:text-white border border-indigo-500/30 hover:border-indigo-400/60 text-xs font-medium transition-all shadow-sm hover:bg-slate-800"
          >
            <PlusIcon className="w-3.5 h-3.5 text-indigo-400" />
            <span>Add Topic</span>
            {isFormOpen ? (
              <ChevronUpIcon className="w-3.5 h-3.5 text-slate-400" />
            ) : (
              <ChevronDownIcon className="w-3.5 h-3.5 text-slate-400" />
            )}
          </button>
        </div>

        {/* Collapsible "+ Add Topic" Form */}
        {isFormOpen && (
          <div className="rounded-2xl bg-slate-900 border border-indigo-500/30 p-4 shadow-xl space-y-3 transition-all animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-1 border-b border-slate-800">
              <div className="flex items-center gap-1.5">
                <SparkIcon className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-xs font-semibold text-slate-200">Add Syllabus Sprint</span>
              </div>
              <span className="text-[10px] text-slate-400">Auto-generates recall questions</span>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Subject Category
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {['Computer Science', 'Physics', 'Mathematics'].map((subj) => (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => {
                        sounds.click();
                        setNewSubject(subj);
                      }}
                      className={`px-2 py-1.5 rounded-lg text-[11px] font-medium border text-center transition-all ${
                        newSubject === subj
                          ? 'bg-indigo-600/30 text-indigo-200 border-indigo-500/80 shadow-sm'
                          : 'bg-slate-800/80 text-slate-400 border-slate-700/60 hover:text-slate-200'
                      }`}
                    >
                      {subj === 'Computer Science' ? 'CS' : subj}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Topic Title
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => {
                    setNewTitle(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="e.g. Graph BFS/DFS or Rotational Dynamics"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700/80 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-sans"
                />
                {formError && <p className="text-[10px] text-rose-400 mt-1">{formError}</p>}
              </div>

              {/* Quick Presets for fast testing */}
              <div>
                <span className="text-[10px] font-medium text-slate-400 block mb-1">
                  Quick JEE/CS Presets:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(SUBJECT_PRESETS[newSubject] || []).map((preset) => (
                    <button
                      key={preset.title}
                      type="button"
                      onClick={() => handlePresetSelect(preset)}
                      className="text-[10px] px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/60 hover:border-slate-500 transition-all text-left"
                    >
                      + {preset.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 hover:from-indigo-500 hover:to-violet-500 transition-all"
                >
                  Create Sprint Card
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Priority Topic Queue Header */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              AI Priority Queue
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
              {displayTopics.length}
            </span>
          </div>
          <span className="text-[10px] text-slate-500">Tap to start sprint</span>
        </div>

        {/* 3 Realistic Pre-Loaded Topic Cards */}
        <div className="space-y-3">
          {displayTopics.map((topic) => {
            const isCompleted = topic.completedToday;
            const isWeak = topic.confidence < 45;

            return (
              <div
                key={topic.id}
                onClick={() => {
                  sounds.click();
                  onSelectTopic(topic.id);
                }}
                className="group relative cursor-pointer overflow-hidden rounded-2xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/60 hover:border-indigo-500/50 p-4 transition-all duration-200 shadow-md hover:shadow-xl hover:shadow-indigo-950/20 active:scale-[0.985]"
              >
                {/* Accent glow on hover */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 group-hover:bg-indigo-500/10 rounded-full blur-xl pointer-events-none transition-all" />

                <div className="flex flex-col gap-2.5">
                  {/* Top line: Subject badge + Priority pill + Duration */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium border ${getSubjectBadgeStyle(
                          topic.subject
                        )}`}
                      >
                        {getSubjectIcon(topic.subject)}
                        {topic.subject}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium border ${getPriorityBadgeStyle(
                          topic
                        )}`}
                      >
                        {isCompleted ? (
                          <CheckCircleIcon className="w-3 h-3 text-emerald-400" />
                        ) : isWeak ? (
                          <AlertTriangleIcon className="w-3 h-3 text-rose-400" />
                        ) : null}
                        {isCompleted
                          ? 'Completed Today'
                          : topic.confidence < 40
                          ? 'Weak Topic'
                          : 'High Priority'}
                      </span>
                    </div>

                    <span className="text-[11px] font-mono text-slate-400">
                      ⏱ {topic.duration} min
                    </span>
                  </div>

                  {/* Topic Title */}
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white group-hover:text-indigo-200 transition-colors tracking-tight">
                      {topic.title}
                    </h3>
                    <div className="mt-0.5 w-6 h-6 rounded-full bg-slate-700/60 group-hover:bg-indigo-600/40 flex items-center justify-center transition-colors shrink-0">
                      <ArrowRightIcon className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-200 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>

                  {/* Confidence Bar & Percentage */}
                  <div className="space-y-1 pt-0.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 font-medium">Topic Mastery</span>
                      <span className="font-mono font-bold text-slate-200">
                        {topic.confidence}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-950/80 rounded-full overflow-hidden border border-slate-700/50">
                      <div
                        className={`h-full bg-gradient-to-r ${getConfidenceBarColor(
                          topic.confidence
                        )} rounded-full transition-all duration-500`}
                        style={{ width: `${topic.confidence}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
