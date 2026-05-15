"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { 
  Plus, 
  Trash2, 
  Search, 
  LayoutDashboard, 
  LogOut, 
  ChevronLeft,
  Save,
  AlertCircle,
  Database,
  CheckCircle2,
  Users,
  Settings,
  Edit3,
  Download,
  RotateCcw,
  BarChart3,
  ShieldCheck,
  Filter
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { quizData as initialData, Question } from "@/data/questions";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Tab = "questions" | "users" | "settings";

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("questions");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  
  const [newQuestion, setNewQuestion] = useState<Omit<Question, "id">>({
    category: "Computer Science",
    question: "",
    options: ["", "", "", ""],
    answer: ""
  });
  
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "success">("idle");

  useEffect(() => {
    if (status === "unauthenticated" || (session?.user as any)?.role !== "admin") {
      router.push("/login");
    }
  }, [status, session, router]);

  useEffect(() => {
    const saved = localStorage.getItem("quiz_questions");
    if (saved) {
      setQuestions(JSON.parse(saved));
    } else {
      setQuestions(initialData);
      localStorage.setItem("quiz_questions", JSON.stringify(initialData));
    }
  }, []);

  const saveToStorage = (updatedQuestions: Question[]) => {
    localStorage.setItem("quiz_questions", JSON.stringify(updatedQuestions));
    setQuestions(updatedQuestions);
  };

  const handleAddQuestion = () => {
    if (!newQuestion.question || !newQuestion.answer || newQuestion.options.some(o => !o)) {
      alert("Please fill all fields");
      return;
    }

    setSaveStatus("saving");
    
    setTimeout(() => {
      if (editingId) {
        const updated = questions.map(q => q.id === editingId ? { ...newQuestion, id: editingId } : q);
        saveToStorage(updated);
      } else {
        const updated = [...questions, { ...newQuestion, id: Date.now() }];
        saveToStorage(updated);
      }
      
      setIsAdding(false);
      setEditingId(null);
      setNewQuestion({
        category: "Computer Science",
        question: "",
        options: ["", "", "", ""],
        answer: ""
      });
      setSaveStatus("success");
      setTimeout(() => setSaveStatus("idle"), 2000);
    }, 800);
  };

  const handleEdit = (question: Question) => {
    setNewQuestion({
      category: question.category,
      question: question.question,
      options: [...question.options],
      answer: question.answer
    });
    setEditingId(question.id);
    setIsAdding(true);
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this question?")) {
      const updated = questions.filter(q => q.id !== id);
      saveToStorage(updated);
    }
  };

  const resetData = () => {
    if (confirm("Reset database to original state? This will delete all custom questions.")) {
      saveToStorage(initialData);
      alert("Database reset successful.");
    }
  };

  const exportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(questions, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "quiz_backup.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
        <Database className="w-10 h-10 text-emerald-500 animate-pulse" />
      </div>
    );
  }

  const categories = ["All", ...new Set(questions.map(q => q.category))];
  const filteredQuestions = questions.filter(q => {
    const matchesSearch = q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         q.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || q.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar - Desktop Only */}
      <aside className="hidden md:flex w-64 bg-slate-900 border-r border-white/5 flex-col p-6 fixed inset-y-0">
        <div className="flex items-center gap-2 mb-10 px-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Admin<span className="text-emerald-500">Pro</span></h1>
        </div>

        <div className="space-y-2 flex-1">
          <button 
            onClick={() => setActiveTab("questions")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
              activeTab === "questions" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-slate-400 hover:bg-white/5"
            )}
          >
            <Database className="w-5 h-5" /> Questions
          </button>
          <button 
            onClick={() => setActiveTab("users")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
              activeTab === "users" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-slate-400 hover:bg-white/5"
            )}
          >
            <Users className="w-5 h-5" /> User List
          </button>
          <button 
            onClick={() => setActiveTab("settings")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
              activeTab === "settings" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-slate-400 hover:bg-white/5"
            )}
          >
            <Settings className="w-5 h-5" /> System Settings
          </button>
        </div>

        <div className="pt-6 border-t border-white/5 space-y-4">
          <button 
            onClick={() => router.push("/")}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl transition-all font-medium"
          >
            <ChevronLeft className="w-5 h-5" /> Back to App
          </button>
          <button 
            onClick={() => router.push("/api/auth/signout")}
            className="w-full flex items-center gap-3 px-4 py-3 text-emerald-400 hover:bg-emerald-500/10 rounded-xl transition-all font-medium"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-6 md:p-10">
        {/* Mobile Nav */}
        <div className="md:hidden flex items-center justify-between mb-8 pb-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-500" />
            <span className="font-bold">Admin Console</span>
          </div>
          <div className="flex gap-4">
            <button onClick={() => setActiveTab("questions")} className={activeTab === "questions" ? "text-emerald-400" : "text-slate-500"}><Database className="w-6 h-6" /></button>
            <button onClick={() => setActiveTab("users")} className={activeTab === "users" ? "text-emerald-400" : "text-slate-500"}><Users className="w-6 h-6" /></button>
            <button onClick={() => setActiveTab("settings")} className={activeTab === "settings" ? "text-emerald-400" : "text-slate-500"}><Settings className="w-6 h-6" /></button>
          </div>
        </div>

        {activeTab === "questions" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
              <div>
                <h2 className="text-3xl font-bold mb-2">Question Management</h2>
                <p className="text-slate-400">Total {questions.length} questions across {new Set(questions.map(q => q.category)).size} categories</p>
              </div>
              <button 
                onClick={() => {
                  setEditingId(null);
                  setNewQuestion({ category: "Computer Science", question: "", options: ["", "", "", ""], answer: "" });
                  setIsAdding(true);
                }}
                className="premium-button px-6 py-4 rounded-2xl flex items-center justify-center gap-2 font-bold shadow-lg shadow-emerald-500/20"
              >
                <Plus className="w-5 h-5" /> New Question
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="glass-card p-6 border-l-4 border-teal-500">
                <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Total</p>
                <p className="text-3xl font-bold">{questions.length}</p>
              </div>
              <div className="glass-card p-6 border-l-4 border-emerald-500">
                <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Categories</p>
                <p className="text-3xl font-bold">{new Set(questions.map(q => q.category)).size}</p>
              </div>
              <div className="glass-card p-6 border-l-4 border-emerald-500">
                <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Last Updated</p>
                <p className="text-lg font-bold">Today</p>
              </div>
              <div className="glass-card p-6 border-l-4 border-teal-500">
                <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Status</p>
                <p className="text-lg font-bold text-emerald-400 flex items-center gap-2">Live <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /></p>
              </div>
            </div>

            <div className="glass-card overflow-hidden">
              <div className="p-6 border-b border-white/5 flex flex-col md:flex-row gap-4 items-center bg-white/[0.02]">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input 
                    type="text"
                    placeholder="Search questions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:border-emerald-500 outline-none transition-all"
                  />
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                  <Filter className="w-5 h-5 text-slate-500 shrink-0" />
                  <select 
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="flex-1 md:w-48 bg-slate-900/50 border border-white/10 rounded-xl py-3 px-4 text-sm outline-none focus:border-emerald-500 transition-all cursor-pointer"
                  >
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-white/5 text-[10px] uppercase tracking-widest text-slate-500 font-bold border-b border-white/5">
                      <th className="px-6 py-5">Question Info</th>
                      <th className="px-6 py-5">Category</th>
                      <th className="px-6 py-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredQuestions.map((q) => (
                      <tr key={q.id} className="hover:bg-white/[0.02] transition-colors group">
                        <td className="px-6 py-6">
                          <p className="text-sm font-medium text-slate-200 line-clamp-1 mb-1">{q.question}</p>
                          <div className="flex gap-2">
                             <span className="text-[10px] font-mono text-slate-500 uppercase tracking-tighter">ID: #{q.id.toString().slice(-4)}</span>
                             <span className="text-[10px] text-emerald-500/80 uppercase font-bold tracking-tighter">Correct: {q.answer}</span>
                          </div>
                        </td>
                        <td className="px-6 py-6">
                          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-[10px] font-bold border border-emerald-500/20 uppercase tracking-wider">
                            {q.category}
                          </span>
                        </td>
                        <td className="px-6 py-6">
                          <div className="flex items-center justify-end gap-2">
                            <button 
                              onClick={() => handleEdit(q)}
                              className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-all"
                            >
                              <Edit3 className="w-5 h-5" />
                            </button>
                            <button 
                              onClick={() => handleDelete(q.id)}
                              className="p-2 text-slate-400 hover:text-emerald-500 hover:bg-emerald-500/10 rounded-lg transition-all"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "users" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
             <h2 className="text-3xl font-bold mb-2">Registered Users</h2>
             <p className="text-slate-400 mb-8">Manage student and instructor accounts</p>
             
             <div className="glass-card overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-white/5 text-[10px] uppercase tracking-widest text-slate-500 font-bold border-b border-white/5">
                      <th className="px-6 py-5">User</th>
                      <th className="px-6 py-5">Role</th>
                      <th className="px-6 py-5">Last Active</th>
                      <th className="px-6 py-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <tr>
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-white">AU</div>
                          <div>
                            <p className="text-sm font-bold">Admin User</p>
                            <p className="text-xs text-slate-500">admin@quizpro.com</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-6"><span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded text-[10px] font-bold">ADMIN</span></td>
                      <td className="px-6 py-6 text-sm text-slate-400">Just now</td>
                      <td className="px-6 py-6 text-right"><button className="text-slate-500 hover:text-white">Manage</button></td>
                    </tr>
                    <tr>
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-white">SU</div>
                          <div>
                            <p className="text-sm font-bold">Student User</p>
                            <p className="text-xs text-slate-500">user@quizpro.com</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-6"><span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded text-[10px] font-bold">STUDENT</span></td>
                      <td className="px-6 py-6 text-sm text-slate-400">2 hours ago</td>
                      <td className="px-6 py-6 text-right"><button className="text-slate-500 hover:text-white">Manage</button></td>
                    </tr>
                  </tbody>
                </table>
             </div>
          </motion.div>
        )}

        {activeTab === "settings" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
             <h2 className="text-3xl font-bold mb-2">System Settings</h2>
             <p className="text-slate-400 mb-8">Global configuration and data tools</p>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass-card p-8">
                   <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Database className="w-5 h-5 text-emerald-500" /> Data Management</h3>
                   <p className="text-sm text-slate-400 mb-8">Backup your questions or reset the database to factory defaults.</p>
                   <div className="space-y-4">
                      <button 
                        onClick={exportData}
                        className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all"
                      >
                         <Download className="w-5 h-5" /> Export Data as JSON
                      </button>
                      <button 
                        onClick={resetData}
                        className="w-full py-4 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all"
                      >
                         <RotateCcw className="w-5 h-5" /> Factory Reset Database
                      </button>
                   </div>
                </div>

                <div className="glass-card p-8 opacity-50 cursor-not-allowed">
                   <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-emerald-500" /> Analytics Settings</h3>
                   <p className="text-sm text-slate-400 mb-8">Configure tracking and reporting parameters.</p>
                   <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                      <span className="text-sm">Real-time stats tracking</span>
                      <div className="w-10 h-6 bg-emerald-500 rounded-full relative"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" /></div>
                   </div>
                </div>
             </div>
          </motion.div>
        )}
      </main>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdding(false)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl glass-card p-8 overflow-y-auto max-h-[90vh] shadow-2xl border-white/10"
            >
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400">
                    {editingId ? <Edit3 className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{editingId ? "Edit Question" : "New Question"}</h2>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Question Creator</p>
                  </div>
                </div>
                <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                  <ChevronLeft className="w-8 h-8 rotate-180 text-slate-500" />
                </button>
              </div>

              <div className="space-y-8">
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 block">Subject Category</label>
                  <select 
                    value={newQuestion.category}
                    onChange={(e) => setNewQuestion({...newQuestion, category: e.target.value})}
                    className="w-full bg-slate-900 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-emerald-500 transition-all appearance-none cursor-pointer"
                  >
                    <option value="Math">Mathematics</option>
                    <option value="Reasoning">Reasoning</option>
                    <option value="GK">General Knowledge</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Science">Science</option>
                    <option value="History">History</option>
                    <option value="Geography">Geography</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 block">Question Text</label>
                  <textarea 
                    value={newQuestion.question}
                    onChange={(e) => setNewQuestion({...newQuestion, question: e.target.value})}
                    rows={3}
                    placeholder="Describe the question clearly..."
                    className="w-full bg-slate-900 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-emerald-500 transition-all placeholder:text-slate-700 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {newQuestion.options.map((opt, idx) => (
                    <div key={idx}>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-2 block">Option {idx + 1}</label>
                      <input 
                        type="text"
                        value={opt}
                        onChange={(e) => {
                          const opts = [...newQuestion.options];
                          opts[idx] = e.target.value;
                          setNewQuestion({...newQuestion, options: opts});
                        }}
                        placeholder={`Option ${idx + 1}`}
                        className="w-full bg-slate-900 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-emerald-500 transition-all placeholder:text-slate-700"
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-emerald-500/80 mb-3 block">Define Correct Answer</label>
                  <select 
                    value={newQuestion.answer}
                    onChange={(e) => setNewQuestion({...newQuestion, answer: e.target.value})}
                    className="w-full bg-emerald-500/5 border border-emerald-500/20 rounded-2xl py-4 px-6 outline-none focus:border-emerald-500 transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Choose one of the options above</option>
                    {newQuestion.options.map((opt, idx) => opt && (
                      <option key={idx} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div className="pt-6">
                  <button 
                    onClick={handleAddQuestion}
                    disabled={saveStatus === "saving"}
                    className="w-full py-5 premium-button rounded-2xl font-bold flex items-center justify-center gap-3 text-lg"
                  >
                    {saveStatus === "saving" ? <Loader2 className="w-6 h-6 animate-spin" /> : <Save className="w-6 h-6" />}
                    {editingId ? "Update Question" : "Publish Question"}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Loader2({ className }: { className?: string }) {
  return <Database className={cn("animate-pulse", className)} />;
}
