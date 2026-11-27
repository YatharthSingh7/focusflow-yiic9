import React, { useState, useEffect } from 'react';
import {
  INITIAL_TOPICS,
  STORAGE_KEYS,
  SUBJECT_PRESETS
} from './data/initialData';
import ScreenSprint from './components/ScreenSprint';
import ScreenFocus from './components/ScreenFocus';
import ScreenMastery from './components/ScreenMastery';
import {
  SparkIcon,
  TimerIcon,
  GaugeIcon
} from './components/Icons';
import { sounds } from './components/AudioService';

export default function App() {
  // 1. Initialize State with localStorage persistence and fallback to sample data
  const [topics, setTopics] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TOPICS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback if localStorage is corrupt or blocked
    }
    return INITIAL_TOPICS;
  });

  const [totalSprints, setTotalSprints] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SPRINTS_COUNT);
      if (saved !== null) return parseInt(saved, 10);
    } catch {}
    return 1; // 1 sprint pre-completed today (Math Definite Integration)
  });

  const [streakDays, setStreakDays] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.STREAK_DAYS);
      if (saved !== null) return parseInt(saved, 10);
    } catch {}
    return 5;
  });

  // Current active screen: 'sprint' | 'focus' | 'mastery'
  const [currentScreen, setCurrentScreen] = useState('sprint');

  // Currently selected topic for Screen 2
  const [selectedTopicId, setSelectedTopicId] = useState('cs-dp');

  // Sorting state for Screen 1
  const [isSortedWeakest, setIsSortedWeakest] = useState(false);

  // Active recall user answer tracking per topic
  const [userAnswers, setUserAnswers] = useState({});

  // Toast notification state
  const [toastMessage, setToastMessage] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TOPICS, JSON.stringify(topics));
    } catch {}
  }, [topics]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SPRINTS_COUNT, totalSprints.toString());
    } catch {}
  }, [totalSprints]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.STREAK_DAYS, streakDays.toString());
    } catch {}
  }, [streakDays]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Find currently active topic
  const activeTopic = topics.find((t) => t.id === selectedTopicId) || topics[0];

  // Screen 1: Selecting a topic card navigates directly to Screen 2
  const handleSelectTopic = (topicId) => {
    setSelectedTopicId(topicId);
    setCurrentScreen('focus');
  };

  // Screen 1: Adding a new topic with auto-generated recall questions
  const handleAddTopic = ({ title, subject }) => {
    // Generate questions based on subject presets or smart defaults
    const presets = SUBJECT_PRESETS[subject] || [];
    const matchedPreset = presets.find((p) =>
      title.toLowerCase().includes(p.title.toLowerCase())
    ) || presets[Math.floor(Math.random() * presets.length)];

    const newTopic = {
      id: `topic-${Date.now()}`,
      subject,
      title,
      confidence: 35, // realistic initial weak score
      priorityTag: 'Weak Topic',
      duration: 25,
      completedToday: false,
      questions: [
        {
          id: `q1-${Date.now()}`,
          question: matchedPreset
            ? matchedPreset.q1
            : `What is the core governing theorem or invariant behind ${title}?`,
          options: matchedPreset
            ? matchedPreset.opts1
            : [
                'Conservation laws & fundamental state invariance',
                'Arbitrary greedy decomposition without boundary conditions',
                'Unconstrained non-deterministic transitions',
                'Strictly exponential space complexity scaling'
              ],
          correctIndex: matchedPreset ? matchedPreset.ans1 : 0,
          explanation: matchedPreset
            ? matchedPreset.exp1
            : `Mastering ${title} relies on isolating state boundaries and applying standard syllabus formulas systematically.`
        },
        {
          id: `q2-${Date.now()}`,
          question: `In high-difficulty JEE/exam problems on ${title}, what common pitfall must be checked first?`,
          options: [
            'Neglecting boundary conditions and dimensional consistency',
            'Applying formula before checking coordinate axis alignment',
            'Assuming symmetry without verifying parity',
            'All of the above'
          ],
          correctIndex: 3,
          explanation: `Examiners test boundary cases, dimensional sanity checks, and underlying symmetry conditions in competitive exams.`
        }
      ]
    };

    setTopics((prev) => [newTopic, ...prev]);
    showToast(`✓ Added "${title}" to AI Priority Queue`);
  };

  // Screen 2: Completing a sprint updates confidence, increments total sprints, and navigates to Screen 3
  const handleCompleteSprint = (topicId, boostAmount) => {
    setTopics((prev) =>
      prev.map((t) => {
        if (t.id === topicId) {
          const newConfidence = Math.min(100, t.confidence + boostAmount);
          return {
            ...t,
            confidence: newConfidence,
            completedToday: true,
            priorityTag: newConfidence >= 70 ? 'Review Ready' : 'Weak Topic'
          };
        }
        return t;
      })
    );

    setTotalSprints((prev) => prev + 1);
    showToast(
      boostAmount === 25
        ? '🎉 Topic Mastered! +25% confidence logged'
        : '↻ Needs Review noted. +8% confidence logged'
    );

    // Automatically navigate to Screen 3 (Mastery Tracker)
    setCurrentScreen('mastery');
  };

  // Screen 3: "Practice →" button on weak topics opens that topic in Screen 2
  const handlePracticeTopic = (topicId) => {
    setSelectedTopicId(topicId);
    setCurrentScreen('focus');
  };

  // Screen 3: "Reset Demo Data" restores initial sample data
  const handleResetDemoData = () => {
    localStorage.removeItem(STORAGE_KEYS.TOPICS);
    localStorage.removeItem(STORAGE_KEYS.SPRINTS_COUNT);
    localStorage.removeItem(STORAGE_KEYS.STREAK_DAYS);
    setTopics(INITIAL_TOPICS);
    setTotalSprints(1);
    setStreakDays(5);
    setUserAnswers({});
    setSelectedTopicId('cs-dp');
    setCurrentScreen('sprint');
    showToast('Demo data restored to initial state');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-0 sm:p-4 md:p-6 font-sans relative selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Ambient Desktop Backdrop Grid & Lighting */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.15),rgba(255,255,255,0))] pointer-events-none" />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Desktop Brand Header */}
      <header className="hidden sm:flex items-center justify-between w-full max-w-[430px] mb-3 px-2 z-10">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-mono tracking-wider uppercase text-slate-400">
            FocusFlow · Mobile Preview
          </span>
        </div>
        <span className="text-[11px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
          Linear × Vercel Aesthetic
        </span>
      </header>

      {/* Mobile-First App Shell: Centered 430px phone frame on desktop, full-bleed on mobile */}
      <div className="w-full max-w-[430px] min-h-screen sm:min-h-[844px] sm:max-h-[890px] bg-slate-900 sm:rounded-[42px] border-0 sm:border sm:border-slate-800/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] flex flex-col relative overflow-hidden ring-1 ring-white/5 z-10">
        {/* Subtle Dynamic Island Bezel on Desktop */}
        <div className="hidden sm:flex justify-center pt-2 pb-1 shrink-0 bg-slate-900 z-30">
          <div className="w-28 h-4 bg-slate-950 rounded-full flex items-center justify-between px-3 border border-slate-800/80">
            <span className="w-2 h-2 rounded-full bg-slate-800" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-900 ring-1 ring-slate-700/50" />
          </div>
        </div>

        {/* Dynamic Toast Notification */}
        {toastMessage && (
          <div className="absolute top-12 left-4 right-4 z-50 p-2.5 rounded-xl bg-slate-800/95 border border-indigo-500/40 text-xs text-white shadow-2xl backdrop-blur-md flex items-center justify-between animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center gap-2">
              <SparkIcon className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span className="font-medium text-[11px]">{toastMessage}</span>
            </div>
            <button
              onClick={() => setToastMessage(null)}
              className="text-slate-400 hover:text-white text-xs px-1"
            >
              ×
            </button>
          </div>
        )}

        {/* Scrollable Screen Content Container */}
        <main className="flex-1 overflow-y-auto relative scroll-smooth">
          {currentScreen === 'sprint' && (
            <ScreenSprint
              topics={topics}
              onSelectTopic={handleSelectTopic}
              onAddTopic={handleAddTopic}
              isSortedWeakest={isSortedWeakest}
              setIsSortedWeakest={setIsSortedWeakest}
              totalSprints={totalSprints}
              dailyGoal={3}
              streakDays={streakDays}
              examDaysLeft={18}
            />
          )}

          {currentScreen === 'focus' && (
            <ScreenFocus
              key={activeTopic.id}
              topic={activeTopic}
              onBackToSprint={() => setCurrentScreen('sprint')}
              onCompleteSprint={handleCompleteSprint}
              userAnswers={userAnswers}
              setUserAnswers={setUserAnswers}
            />
          )}

          {currentScreen === 'mastery' && (
            <ScreenMastery
              topics={topics}
              totalSprints={totalSprints}
              streakDays={streakDays}
              onPracticeTopic={handlePracticeTopic}
              onResetDemoData={handleResetDemoData}
            />
          )}
        </main>

        {/* Persistent Bottom Tab Bar: switches cleanly between all 3 screens */}
        <nav className="sticky bottom-0 left-0 right-0 z-30 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800/80 px-4 py-2 flex items-center justify-around shadow-2xl">
          {/* Tab 1: Sprint */}
          <button
            onClick={() => {
              sounds.click();
              setCurrentScreen('sprint');
            }}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
              currentScreen === 'sprint'
                ? 'text-indigo-400 font-semibold'
                : 'text-slate-400 hover:text-slate-200 font-normal'
            }`}
          >
            <div className="relative">
              <SparkIcon
                className={`w-5 h-5 transition-transform ${
                  currentScreen === 'sprint' ? 'scale-110 text-indigo-400' : ''
                }`}
              />
              {currentScreen === 'sprint' && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-indigo-400" />
              )}
            </div>
            <span className="text-[10px] tracking-tight">1. Sprint</span>
          </button>

          {/* Tab 2: Focus */}
          <button
            onClick={() => {
              sounds.click();
              setCurrentScreen('focus');
            }}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all relative ${
              currentScreen === 'focus'
                ? 'text-indigo-400 font-semibold'
                : 'text-slate-400 hover:text-slate-200 font-normal'
            }`}
          >
            <div className="relative">
              <TimerIcon
                className={`w-5 h-5 transition-transform ${
                  currentScreen === 'focus' ? 'scale-110 text-indigo-400' : ''
                }`}
              />
              {currentScreen === 'focus' && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-indigo-400" />
              )}
            </div>
            <span className="text-[10px] tracking-tight">2. Focus</span>
          </button>

          {/* Tab 3: Mastery */}
          <button
            onClick={() => {
              sounds.click();
              setCurrentScreen('mastery');
            }}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
              currentScreen === 'mastery'
                ? 'text-indigo-400 font-semibold'
                : 'text-slate-400 hover:text-slate-200 font-normal'
            }`}
          >
            <div className="relative">
              <GaugeIcon
                className={`w-5 h-5 transition-transform ${
                  currentScreen === 'mastery' ? 'scale-110 text-indigo-400' : ''
                }`}
              />
              {currentScreen === 'mastery' && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-indigo-400" />
              )}
            </div>
            <span className="text-[10px] tracking-tight">3. Mastery</span>
          </button>
        </nav>
      </div>

      {/* Desktop Helper Subtitle */}
      <footer className="hidden sm:block text-center mt-3 text-[11px] text-slate-500 z-10">
        Tip: Tap <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700 font-mono text-[10px]">⏩ Demo 0:03</kbd> on Screen 2 to finish a sprint in 3 seconds.
      </footer>
    </div>
  );
}
