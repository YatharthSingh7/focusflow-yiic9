import React, { useState, useEffect, useRef } from 'react';
import {
  TimerIcon,
  PlayIcon,
  PauseIcon,
  RotateCcwIcon,
  FastForwardIcon,
  CheckIcon,
  CrossIcon,
  SparkIcon,
  ArrowLeftIcon,
  InfoIcon,
  CheckCircleIcon,
  AtomIcon,
  CodeIcon,
  MathIcon
} from './Icons';
import { sounds } from './AudioService';

export default function ScreenFocus({
  topic,
  onBackToSprint,
  onCompleteSprint,
  userAnswers,
  setUserAnswers
}) {
  const TOTAL_TIMER_SECONDS = 25 * 60; // 25:00
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIMER_SECONDS);
  const [isRunning, setIsRunning] = useState(false);
  const [timerFinished, setTimerFinished] = useState(false);

  // Interval reference
  const timerRef = useRef(null);

  // Strictly ensure timer starts paused at 25:00 on load or when topic changes
  useEffect(() => {
    setIsRunning(false);
    setTimeLeft(TOTAL_TIMER_SECONDS);
    setTimerFinished(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [topic?.id]);

  // Interval handler
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            timerRef.current = null;
            setIsRunning(false);
            setTimerFinished(true);
            sounds.timerDone();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isRunning]);

  // Formatter for MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Fast-forward demo button (sets to 3 seconds remaining)
  const handleFastForwardDemo = () => {
    sounds.click();
    setTimeLeft(3);
    setTimerFinished(false);
    setIsRunning(true);
  };

  const handleResetTimer = () => {
    sounds.click();
    setIsRunning(false);
    setTimeLeft(TOTAL_TIMER_SECONDS);
    setTimerFinished(false);
  };

  const toggleTimer = () => {
    sounds.click();
    if (timeLeft === 0) {
      setTimeLeft(TOTAL_TIMER_SECONDS);
      setTimerFinished(false);
    }
    setIsRunning(!isRunning);
  };

  // Answer tracking for this topic
  const currentAnswers = userAnswers[topic.id] || {};
  const questions = topic.questions || [];
  const answeredCount = Object.keys(currentAnswers).length;
  const allAnswered = questions.length > 0 && answeredCount >= questions.length;

  const handleSelectOption = (qIndex, optionIndex, correctIndex) => {
    if (currentAnswers[qIndex] !== undefined) return; // already answered

    if (optionIndex === correctIndex) {
      sounds.correct();
    } else {
      sounds.incorrect();
    }

    setUserAnswers((prev) => ({
      ...prev,
      [topic.id]: {
        ...(prev[topic.id] || {}),
        [qIndex]: optionIndex
      }
    }));
  };

  // Circular timer geometry
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const progressRatio = timeLeft / TOTAL_TIMER_SECONDS;
  const strokeDashoffset = circumference * (1 - progressRatio);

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

  return (
    <div className="flex flex-col min-h-full pb-24">
      {/* Top Bar with Subject, Title, and Switch Button */}
      <header className="sticky top-0 z-20 px-4 py-3 bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            onClick={() => {
              sounds.click();
              onBackToSprint();
            }}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors shrink-0"
            title="Return to Today's Sprint"
          >
            <ArrowLeftIcon className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium border ${getSubjectBadgeStyle(
                topic.subject
              )}`}
            >
              {getSubjectIcon(topic.subject)}
              {topic.subject}
            </span>
            <h1 className="text-xs font-semibold text-white truncate max-w-[210px] mt-0.5">
              {topic.title}
            </h1>
          </div>
        </div>

        <button
          onClick={() => {
            sounds.click();
            onBackToSprint();
          }}
          className="shrink-0 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 hover:border-slate-600 text-xs font-medium transition-all"
        >
          Switch
        </button>
      </header>

      <div className="p-4 space-y-4">
        {/* Tactile Pomodoro Focus Timer Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-800/90 via-slate-800/60 to-slate-900/90 border border-slate-700/70 p-5 shadow-2xl backdrop-blur-md">
          {/* Ambient Spotlight */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Top Indicator */}
            <div className="flex items-center gap-2 mb-3">
              <span
                className={`w-2 h-2 rounded-full ${
                  isRunning
                    ? 'bg-emerald-400 animate-ping'
                    : timerFinished
                    ? 'bg-emerald-400'
                    : 'bg-amber-400'
                }`}
              />
              <span className="text-[11px] font-mono tracking-wider uppercase text-slate-300 font-semibold">
                {timerFinished
                  ? 'INTERVAL COMPLETE'
                  : isRunning
                  ? 'DEEP SPRINT ACTIVE'
                  : 'FOCUS PAUSED'}
              </span>
            </div>

            {/* Circular Countdown Ring */}
            <div className="relative w-44 h-44 flex items-center justify-center my-1">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 130 130">
                {/* Background Ring Track */}
                <circle
                  cx="65"
                  cy="65"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-slate-800/80 fill-none"
                />
                {/* Progress Arc */}
                <circle
                  cx="65"
                  cy="65"
                  r={radius}
                  stroke="url(#timerGradient)"
                  strokeWidth="8"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="fill-none transition-all duration-300 ease-linear"
                />
                <defs>
                  <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Digital Monospace Time Readout */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-3xl font-extrabold text-white tracking-tight tabular-nums">
                  {formatTime(timeLeft)}
                </span>
                <span className="text-[10px] text-slate-400 font-medium uppercase tracking-widest mt-0.5">
                  Pomodoro 25m
                </span>
              </div>
            </div>

            {/* Celebratory Banner if finished */}
            {timerFinished && (
              <div className="mt-2 mb-3 px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 animate-bounce">
                <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
                <span>Focus interval finished! Test recall below</span>
              </div>
            )}

            {/* Tactile Timer Buttons */}
            <div className="flex items-center gap-2.5 mt-3 w-full justify-center">
              {/* Reset Button */}
              <button
                onClick={handleResetTimer}
                className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-all shadow-sm active:scale-95"
                title="Reset to 25:00"
              >
                <RotateCcwIcon className="w-4 h-4" />
              </button>

              {/* Start / Pause Button */}
              <button
                onClick={toggleTimer}
                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-semibold text-xs tracking-wide transition-all shadow-lg active:scale-95 ${
                  isRunning
                    ? 'bg-amber-600/90 hover:bg-amber-500 text-white shadow-amber-600/30'
                    : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-indigo-600/30'
                }`}
              >
                {isRunning ? (
                  <>
                    <PauseIcon className="w-4 h-4" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <PlayIcon className="w-4 h-4" />
                    <span>{timeLeft === TOTAL_TIMER_SECONDS ? 'Start Sprint' : 'Resume'}</span>
                  </>
                )}
              </button>

              {/* Fast-Forward Demo 0:03 Button */}
              <button
                onClick={handleFastForwardDemo}
                className="flex items-center gap-1.5 px-3 py-3 rounded-2xl bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-300 border border-indigo-500/40 text-xs font-mono font-medium transition-all shadow-sm active:scale-95"
                title="Fast forward to 3s to demo sprint completion"
              >
                <FastForwardIcon className="w-3.5 h-3.5 text-indigo-400" />
                <span>0:03 Demo</span>
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Active Recall Check Section */}
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SparkIcon className="w-4 h-4 text-indigo-400" />
              <h2 className="text-sm font-bold text-white tracking-tight">Active Recall Check</h2>
            </div>
            {/* Live X / Y Answered badge */}
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border transition-all ${
                allAnswered
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-sm shadow-emerald-500/20'
                  : 'bg-slate-800 text-slate-300 border-slate-700'
              }`}
            >
              {answeredCount} / {questions.length} Answered
            </span>
          </div>

          <p className="text-[11px] text-slate-400">
            Immediate feedback active recall tests reinforce memory consolidation faster than passive reading.
          </p>

          {/* Question Cards */}
          <div className="space-y-4">
            {questions.map((q, qIdx) => {
              const selectedOpt = currentAnswers[qIdx];
              const isAnswered = selectedOpt !== undefined;
              const isCorrect = isAnswered && selectedOpt === q.correctIndex;

              return (
                <div
                  key={q.id || qIdx}
                  className="rounded-2xl bg-slate-800/80 border border-slate-700/80 p-4 space-y-3 shadow-lg"
                >
                  <div className="flex items-start gap-2">
                    <span className="font-mono text-xs font-bold text-indigo-400 shrink-0 mt-0.5">
                      Q{qIdx + 1}.
                    </span>
                    <h3 className="text-xs font-semibold text-slate-100 leading-snug">
                      {q.question}
                    </h3>
                  </div>

                  {/* Multiple Choice Options */}
                  <div className="space-y-2">
                    {q.options.map((optionText, optIdx) => {
                      const isChosen = selectedOpt === optIdx;
                      const isRightAnswer = optIdx === q.correctIndex;

                      let btnStyle = 'bg-slate-900/70 border-slate-700/70 text-slate-300 hover:bg-slate-900 hover:border-slate-600';

                      if (isAnswered) {
                        if (isRightAnswer) {
                          btnStyle = 'bg-emerald-500/20 border-emerald-500/80 text-emerald-200 ring-1 ring-emerald-500/40 shadow-sm';
                        } else if (isChosen) {
                          btnStyle = 'bg-rose-500/20 border-rose-500/80 text-rose-200 ring-1 ring-rose-500/40 shadow-sm';
                        } else {
                          btnStyle = 'bg-slate-900/40 border-slate-800 text-slate-500 opacity-60';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(qIdx, optIdx, q.correctIndex)}
                          className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-2.5 ${btnStyle}`}
                        >
                          <span
                            className={`w-5 h-5 rounded-md flex items-center justify-center font-mono text-[10px] font-bold shrink-0 mt-0.5 ${
                              isAnswered && isRightAnswer
                                ? 'bg-emerald-500 text-slate-950 font-bold'
                                : isAnswered && isChosen
                                ? 'bg-rose-500 text-white'
                                : 'bg-slate-800 text-slate-400'
                            }`}
                          >
                            {isAnswered && isRightAnswer ? (
                              <CheckIcon className="w-3 h-3 text-slate-950 stroke-[3]" />
                            ) : isAnswered && isChosen ? (
                              <CrossIcon className="w-3 h-3 text-white stroke-[3]" />
                            ) : (
                              String.fromCharCode(65 + optIdx)
                            )}
                          </span>
                          <span className="leading-relaxed flex-1">{optionText}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation Box (Reveals once answered) */}
                  {isAnswered && (
                    <div
                      className={`p-3 rounded-xl border text-xs space-y-1 animate-in fade-in duration-200 ${
                        isCorrect
                          ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300'
                          : 'bg-rose-950/30 border-rose-500/30 text-rose-300'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-semibold text-[11px]">
                        <InfoIcon className="w-3.5 h-3.5" />
                        <span>{isCorrect ? 'Correct Insight' : 'Review Concept'}</span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-slate-300">
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* All Recall Checks Complete Emerald Banner */}
          {allAnswered && (
            <div className="rounded-2xl bg-gradient-to-r from-emerald-950/80 via-emerald-900/60 to-slate-900 border border-emerald-500/50 p-4 space-y-3 shadow-xl animate-in zoom-in-95 duration-300">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-emerald-300">
                    All recall checks complete!
                  </h4>
                  <p className="text-[11px] text-slate-300">
                    Tap a confidence button below to save progress and update mastery analytics.
                  </p>
                </div>
              </div>

              {/* Two Action Buttons: Mastered vs Needs Review */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                {/* Needs Review (+8%) */}
                <button
                  onClick={() => {
                    sounds.levelUp();
                    onCompleteSprint(topic.id, 8);
                  }}
                  className="flex flex-col items-center justify-center py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 hover:border-amber-400 transition-all active:scale-95 shadow-md"
                >
                  <span className="text-xs font-bold">↻ Needs Review</span>
                  <span className="text-[10px] font-mono text-amber-400/90">+8% Confidence</span>
                </button>

                {/* Mastered (+25%) */}
                <button
                  onClick={() => {
                    sounds.levelUp();
                    onCompleteSprint(topic.id, 25);
                  }}
                  className="flex flex-col items-center justify-center py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-600/30 border border-emerald-400/40 transition-all active:scale-95 ring-2 ring-emerald-500/20"
                >
                  <span className="text-xs font-bold">✓ Mastered</span>
                  <span className="text-[10px] font-mono text-emerald-100">+25% Confidence</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
