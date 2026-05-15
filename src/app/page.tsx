"use client";

import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { 
  Calculator, 
  BrainCircuit, 
  Globe, 
  Monitor, 
  Sparkles,
  ChevronRight,
  TrendingUp,
  History,
  ShieldCheck,
  LogOut,
  User,
  FlaskConical,
  Library,
  Map
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { quizData as staticData } from "@/data/questions";
import QuizEngine from "@/components/QuizEngine";

const categories = [
  { id: "Math", name: "Mathematics", icon: Calculator, color: "from-teal-500 to-emerald-600", desc: "Algebra, Geometry & Arithmetic" },
  { id: "Reasoning", name: "Reasoning", icon: BrainCircuit, color: "from-emerald-500 to-teal-600", desc: "Logical & Analytical Skills" },
  { id: "GK", name: "General Knowledge", icon: Globe, color: "from-emerald-500 to-teal-600", desc: "Current Affairs & Static GK" },
  { id: "Computer Science", name: "Computer Science", icon: Monitor, color: "from-teal-500 to-emerald-600", desc: "OS, Networking & Programming" },
  { id: "Science", name: "Science", icon: FlaskConical, color: "from-emerald-500 to-teal-600", desc: "Physics, Chemistry & Biology" },
  { id: "History", name: "History", icon: Library, color: "from-teal-500 to-teal-600", desc: "Ancient & Modern History" },
  { id: "Geography", name: "Geography", icon: Map, color: "from-emerald-500 to-emerald-600", desc: "World & Physical Geography" },
];

export default function Home() {
  const { data: session } = useSession();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isQuizActive, setIsQuizActive] = useState(false);
  const [dynamicQuestions, setDynamicQuestions] = useState(staticData);
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("quiz_questions");
    if (saved) {
      setDynamicQuestions(JSON.parse(saved));
    }
  }, []);

  const filteredQuestions = dynamicQuestions.filter(q => q.category === selectedCategory);

  if (isQuizActive && selectedCategory) {
    return (
      <main className="min-h-screen py-12 bg-[#0f172a]">
        <QuizEngine 
          questions={filteredQuestions} 
          category={selectedCategory}
          onHome={() => {
            setIsQuizActive(false);
            setSelectedCategory(null);
          }}
        />
      </main>
    );
  }

  const isAdmin = (session?.user as any)?.role === "admin";

  return (
    <main className="min-h-screen pb-20">
      {/* Header */}
      <header className="p-6 md:px-12 flex justify-between items-center bg-slate-900/50 backdrop-blur-xl border-b border-white/5 sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 premium-button rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">Quiz<span className="text-emerald-500">Pro</span></span>
        </div>
        
        <div className="flex items-center gap-3 md:gap-6">
          {session ? (
            <div className="flex items-center gap-4">
              {isAdmin && (
                <button 
                  onClick={() => router.push("/admin")}
                  className="hidden md:flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-xl text-sm font-bold border border-emerald-500/20 hover:bg-emerald-500/20 transition-all"
                >
                  <ShieldCheck className="w-4 h-4" /> Admin Panel
                </button>
              )}
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold">{session.user?.name}</p>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500">Student</p>
                </div>
                <button 
                  onClick={() => signOut()}
                  className="p-2.5 bg-white/5 hover:bg-emerald-500/10 hover:text-emerald-500 rounded-xl transition-all"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          ) : (
            <button 
              onClick={() => router.push("/login")}
              className="px-6 py-2.5 premium-button rounded-xl font-bold text-sm shadow-lg shadow-emerald-500/20"
            >
              Login
            </button>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 md:px-12 pt-8 pb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Master Your Exams with <br />
            <span className="premium-gradient-text">Interactive Practice.</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl">
            Prepare for Engineering, UPSC, CDS, and more with our curated MCQ sets. 
            Available offline and designed for focus.
          </p>
        </motion.div>
      </section>

      {/* Categories Grid */}
      <section className="px-6 md:px-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Select Category</h2>
          <span className="text-slate-500 text-sm">{categories.length} Topics Available</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setSelectedCategory(cat.id)}
              className={`glass-card p-6 glass-card-hover cursor-pointer group relative overflow-hidden ${
                selectedCategory === cat.id ? "ring-2 ring-emerald-500 bg-emerald-500/5" : ""
              }`}
            >
              {/* Glow effect */}
              <div className={`absolute -right-8 -top-8 w-24 h-24 rounded-full blur-3xl opacity-20 bg-gradient-to-br ${cat.color}`} />
              
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                <cat.icon className="text-white w-7 h-7" />
              </div>
              
              <h3 className="text-xl font-bold mb-2">{cat.name}</h3>
              <p className="text-slate-400 text-sm mb-6">{cat.desc}</p>
              
              <div className="flex items-center text-emerald-400 font-semibold text-sm group-hover:gap-2 transition-all">
                Select Topic <ChevronRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Start Button */}
      <AnimatePresence>
        {selectedCategory && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-8 left-0 right-0 px-6 flex justify-center z-50"
          >
            <button 
              onClick={() => setIsQuizActive(true)}
              className="w-full max-w-lg py-5 premium-button rounded-2xl font-bold text-lg shadow-2xl shadow-emerald-500/40 flex items-center justify-center gap-3"
            >
              Start Practice Session <Sparkles className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer / App-like Bottom Nav (Visible on Mobile) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 glass-card rounded-t-3xl border-t border-white/10 px-8 flex justify-between items-center z-40">
        <button className="flex flex-col items-center gap-1 text-emerald-500">
          <Sparkles className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Discover</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-500">
          <History className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">History</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-500">
          <TrendingUp className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Stats</span>
        </button>
      </nav>
    </main>
  );
}
