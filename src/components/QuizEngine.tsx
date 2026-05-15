"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Timer, CheckCircle2, XCircle, ChevronRight, Trophy, RefreshCcw, Home, AlertCircle } from "lucide-react";
import { Question } from "@/data/questions";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface QuizEngineProps {
  questions: Question[];
  category: string;
  onHome: () => void;
}

export default function QuizEngine({ questions, category, onHome }: QuizEngineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  if (questions.length === 0) {
    return (
      <div className="max-w-md mx-auto p-12 glass-card text-center">
        <AlertCircle className="w-16 h-16 text-slate-500 mx-auto mb-6" />
        <h2 className="text-2xl font-bold mb-2">No Questions Found</h2>
        <p className="text-slate-400 mb-8">This category is currently empty. Please check back later or add questions as admin.</p>
        <button onClick={onHome} className="w-full py-4 premium-button rounded-2xl font-bold">Back to Dashboard</button>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  const handleNext = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setTimeLeft(30);
    } else {
      setShowResult(true);
    }
  }, [currentIndex, questions.length]);

  useEffect(() => {
    if (showResult || isAnswered) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsAnswered(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, isAnswered, showResult]);

  const handleOptionSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    if (option === currentQuestion.answer) {
      setScore((prev) => prev + 1);
    }
  };

  if (showResult) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md mx-auto p-8 glass-card text-center"
      >
        <Trophy className="w-20 h-20 mx-auto mb-6 text-yellow-400 animate-bounce" />
        <h2 className="text-3xl font-bold mb-2 premium-gradient-text">Quiz Completed!</h2>
        <p className="text-slate-400 mb-8">You mastered the {category} category.</p>
        
        <div className="flex justify-center gap-8 mb-10">
          <div className="text-center">
            <p className="text-4xl font-bold text-white">{score}</p>
            <p className="text-xs text-slate-400 uppercase tracking-widest">Score</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-white">{Math.round((score / questions.length) * 100)}%</p>
            <p className="text-xs text-slate-400 uppercase tracking-widest">Accuracy</p>
          </div>
        </div>

        <div className="space-y-4">
          <button 
            onClick={() => {
              setCurrentIndex(0);
              setScore(0);
              setShowResult(false);
              setSelectedOption(null);
              setIsAnswered(false);
              setTimeLeft(30);
            }}
            className="w-full py-4 premium-button rounded-2xl font-semibold flex items-center justify-center gap-2"
          >
            <RefreshCcw className="w-5 h-5" /> Retry Quiz
          </button>
          <button 
            onClick={onHome}
            className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <Home className="w-5 h-5" /> Back to Home
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={onHome}
            className="p-2 hover:bg-white/10 rounded-xl transition-colors text-slate-400 hover:text-white"
          >
            <XCircle className="w-6 h-6" />
          </button>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1 block">
              {category} • Question {currentIndex + 1}/{questions.length}
            </span>
            <div className="h-1.5 w-48 bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-emerald-500"
                initial={{ width: 0 }}
                animate={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
        <div className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 glass-card font-mono font-bold",
          timeLeft < 10 ? "text-emerald-500 animate-pulse" : "text-emerald-400"
        )}>
          <Timer className="w-5 h-5" />
          {timeLeft}s
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="glass-card p-8 mb-8"
        >
          <h3 className="text-2xl font-medium leading-relaxed mb-10 text-slate-100">
            {currentQuestion.question}
          </h3>

          <div className="grid grid-cols-1 gap-4">
            {currentQuestion.options.map((option, index) => {
              const isCorrect = isAnswered && option === currentQuestion.answer;
              const isWrong = isAnswered && selectedOption === option && option !== currentQuestion.answer;
              const isSelected = selectedOption === option;

              return (
                <button
                  key={index}
                  disabled={isAnswered}
                  onClick={() => handleOptionSelect(option)}
                  className={cn(
                    "w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 flex justify-between items-center group",
                    !isAnswered && "border-white/5 bg-white/5 hover:border-emerald-500/50 hover:bg-emerald-500/10",
                    isCorrect && "border-emerald-500 bg-emerald-500/10 text-emerald-400",
                    isWrong && "border-emerald-500 bg-emerald-500/10 text-emerald-400",
                    isSelected && !isAnswered && "border-emerald-500 bg-emerald-500/10"
                  )}
                >
                  <span className="font-medium">{option}</span>
                  {isCorrect && <CheckCircle2 className="w-6 h-6 shrink-0" />}
                  {isWrong && <XCircle className="w-6 h-6 shrink-0" />}
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-end">
        {isAnswered && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={handleNext}
            className="flex items-center gap-2 px-8 py-4 premium-button rounded-2xl font-bold shadow-lg shadow-emerald-500/20"
          >
            {currentIndex < questions.length - 1 ? "Next Question" : "View Results"}
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        )}
      </div>
    </div>
  );
}
