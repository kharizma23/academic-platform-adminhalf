"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowLeft, Send, Bot, User, Sparkles, PlusCircle, CheckCircle, Brain, BookOpen, Layers, Target, Users, Loader2 } from "lucide-react";
import { robustFetch } from "@/lib/cache";



interface Message {
 role: "user" | "ai";
 content: string;
 intent?: "question_generation" | "data_retrieval" | "general_chat";
 data?: any;
 suggestions?: string[];
}

export default function AIAssistant() {
 const [messages, setMessages] = useState<Message[]>([
 { role: "ai", content: "Hello Admin! I'm your AI Academic Assistant. I can help you generate question papers, fetch student rankings, and evaluate submissions. How can I help you today?" }
 ]);
 const [input, setInput] = useState("");
 const [loading, setLoading] = useState(false);
 
 // Test Creation State
 const [testConfig, setTestConfig] = useState<any>(null);
 const [isAssigning, setIsAssigning] = useState(false);
 
 const chatEndRef = useRef<HTMLDivElement>(null);
 const API_BASE = "http://127.0.0.1:8000/api";

 const [sessionId, setSessionId] = useState("");

 useEffect(() => {
 setSessionId(Math.random().toString(36).substring(7).toUpperCase());
 }, []);

 const scrollToBottom = () => {
 chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
 };

 useEffect(() => {
 scrollToBottom();
 }, [messages]);

 const handleSend = async (forcedMsg?: string) => {
 const messageToSend = forcedMsg || input;
 if (!messageToSend.trim()) return;

 const userMsg: Message = { role: "user", content: messageToSend };
 setMessages((prev) => [...prev, userMsg]);
 if (!forcedMsg) setInput("");
 setLoading(true);

 try {
 const res = await robustFetch(`${API_BASE}/ai/chat`, {
 method: "POST",
 headers: { "Content-Type": "application/json" },
 body: JSON.stringify({ message: messageToSend }),
 });
 const data = await res.json();
 
 if (res.status !== 200) {
 setMessages((prev) => [...prev, { role: "ai", content: `Neural Node Error (${res.status}): ${data.message || "Failed"}` }]);
 setLoading(false);
 return;
 }

 const aiResponse = data.message || "No signal received.";
 const aiIntent = data.intent || "general_chat";

 const newAiMsg: Message = { 
 role: "ai", 
 content: aiResponse, 
 intent: aiIntent, 
 data: data.data,
 suggestions: data.suggestions || []
 };
 
 setMessages((prev) => [...prev, newAiMsg]);

 // If intent is question generation, set the config for the UI
 if (aiIntent === "question_generation" && data.data?.questions) {
 setTestConfig({
 subject: data.data.subject,
 topic: data.data.topic,
 questions: data.data.questions,
 department: "CSE", // Default
 year: 3, // Default
 title: `${data.data.subject} AI Generated Quiz`
 });
 }
 } catch (err) {
 console.error(err);
 setMessages((prev) => [...prev, { role: "ai", content: "Sorry, I'm having trouble connecting to the neural brain. Is the Flask backend running?" }]);
 } finally {
 setLoading(false);
 }
 };

 const handleCreateAndAssign = async () => {
 if (!testConfig) return;
 setIsAssigning(true);

 try {
 const token = localStorage.getItem('token');
 const res = await fetch(`${API_BASE}/ai/save-generated-test`, {
 method: 'POST',
 headers: {
 'Content-Type': 'application/json',
 'Authorization': `Bearer ${token}`
 },
 body: JSON.stringify({
 title: testConfig.title,
 subject: testConfig.subject,
 topic: testConfig.topic,
 questions: testConfig.questions
 })
 });
 
 const data = await res.json();
 
 if (res.ok) {
 setMessages(prev => [...prev, { 
 role: "ai", 
 content: `✅ Test Node Executed. "${testConfig.title}" has been successfully committed to the institutional archive and assigned to students.` 
 }]);
 setTestConfig(null);
 } else {
 alert(data.detail || "Neural handshake failure during deployment.");
 }
 } catch (err) {
 console.error(err);
 alert("Failed to create and assign test.");
 } finally {
 setIsAssigning(false);
 }
 };

 return (
 <div className="flex flex-col h-[calc(100vh-140px)] bg-slate-950 text-slate-100 rounded-[2.5rem] border border-slate-800 shadow-2xl overflow-hidden font-sans relative">
 {/* Header Section */}
 <div className="p-8 bg-slate-900/50 border-b border-white/5 flex items-center justify-between backdrop-blur-xl">
 <div className="flex items-center gap-4">
 <button 
 onClick={() => window.location.href = '/admin'}
 className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all border border-white/5 group"
 >
 <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-emerald-400" />
 </button>
 <div>
 <h1 className="text-4xl font-black font-black  uppercase flex items-center gap-2">
 AI Exam Center <Sparkles size={16} className="text-emerald-500 animate-pulse" />
 </h1>
 <p className="text-3xl font-black font-black font-black text-slate-500 uppercase tracking-widest">Autonomous Assessment Protocol v4.0</p>
 </div>
 </div>
 <div className="flex gap-3">
 <div className="px-5 py-2 bg-slate-800/50 rounded-xl text-3xl font-black font-black font-black uppercase tracking-widest border border-white/5">
 Verification Node
 </div>
 <div className="px-5 py-2 bg-emerald-600/20 text-emerald-400 border border-emerald-500/20 rounded-xl text-3xl font-black font-black font-black uppercase tracking-widest shadow-lg shadow-emerald-900/30">
 Neural Link: Active
 </div>
 </div>
 </div>

 {/* Messages */}
 <div className="flex-1 overflow-y-auto p-8 space-y-10 scrollbar-hide">
 {messages.map((msg, i) => (
 <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-4 duration-500`}>
 <div className={`flex gap-6 max-w-[85%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
 <div className={`flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center shadow-2xl transition-transform hover:scale-110 ${msg.role === "user" ? "bg-slate-800 border border-slate-700" : "bg-gradient-to-br from-emerald-600 to-teal-700 border border-emerald-400/30"}`}>
 {msg.role === "user" ? <User size={24} className="text-slate-300" /> : <Bot size={24} className="text-white" />}
 </div>
 <div className="space-y-4">
 <div className={`p-6 rounded-[2rem] backdrop-blur-xl ${msg.role === "user" ? "bg-slate-800/80 text-slate-100 rounded-tr-none border border-slate-700/50 shadow-xl" : "bg-white/5 border border-white/10 rounded-tl-none leading-relaxed text-slate-200 shadow-2xl"}`}>
 <p className="text-[15px]  whitespace-pre-wrap">{msg.content}</p>
 </div>

 {/* Question Generation View */}
 {msg.intent === "question_generation" && testConfig && i === messages.length - 1 && (
 <div className="p-6 bg-slate-900/60 border border-emerald-500/30 rounded-[2.5rem] space-y-6 shadow-2xl backdrop-blur-2xl animate-in zoom-in-95 duration-500 ring-1 ring-emerald-500/20">
 <div className="flex items-center justify-between pb-4 border-b border-white/10">
 <div className="flex items-center gap-3">
 <div className="p-2 bg-emerald-500/20 rounded-xl">
 <Layers size={18} className="text-emerald-400" />
 </div>
 <h4 className="text-2xl font-black font-black text-white uppercase tracking-wider">Test Configuration</h4>
 </div>
 <span className="px-3 py-1 bg-emerald-500/10 rounded-full text-3xl font-black font-black font-black text-emerald-400 uppercase">{testConfig.questions.length} Questions</span>
 </div>

 <div className="grid grid-cols-2 gap-4">
 <div className="space-y-1.5">
 <label className="text-3xl font-black font-black font-black text-slate-500 uppercase ml-1">Title</label>
 <input 
 type="text" 
 className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-4xl font-black font-black focus:border-emerald-500 transition-all outline-none"
 value={testConfig.title}
 onChange={(e) => setTestConfig({...testConfig, title: e.target.value})}
 />
 </div>
 <div className="space-y-1.5">
 <label className="text-3xl font-black font-black font-black text-slate-500 uppercase ml-1">Department</label>
 <select 
 className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-4xl font-black font-black focus:border-emerald-500 transition-all outline-none"
 value={testConfig.department}
 onChange={(e) => setTestConfig({...testConfig, department: e.target.value})}
 >
 <option value="CSE">Computer Science</option>
 <option value="ECE">Electronics (ECE)</option>
 <option value="IT">Info Tech</option>
 <option value="MECH">Mechanical</option>
 </select>
 </div>
 </div>

 <button 
 onClick={handleCreateAndAssign}
 disabled={isAssigning}
 className="w-full h-14 flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-2xl transition-all font-black uppercase tracking-widest text-4xl font-black font-black shadow-lg shadow-emerald-500/20 disabled:opacity-50"
 >
 {isAssigning ? <Loader2 className="w-5 h-5 animate-spin" /> : <Target className="w-5 h-5" />}
 Execute Live Assignment
 </button>
 </div>
 )}

 {/* Suggestions List */}
 {msg.role === "ai" && msg.suggestions && msg.suggestions.length > 0 && (
 <div className="flex flex-wrap gap-2 pt-2">
 {msg.suggestions.map((s, idx) => (
 <button 
 key={idx}
 onClick={() => handleSend(s)}
 className="px-4 py-2 bg-emerald-500/5 hover:bg-emerald-500/10 border border-emerald-500/20 hover:border-emerald-500/40 rounded-full text-4xl font-black font-black font-black text-emerald-400 transition-all active:scale-95"
 >
 {s}
 </button>
 ))}
 </div>
 )}
 </div>
 </div>
 </div>
 ))}
 {loading && (
 <div className="flex justify-start">
 <div className="flex gap-4 items-center pl-2">
 <div className="w-12 h-12 rounded-2xl bg-emerald-950/40 border border-emerald-500/20 flex items-center justify-center animate-pulse">
 <Brain size={22} className="text-emerald-500/40" />
 </div>
 <div className="flex gap-1.5">
 {[0, 1, 2].map(i => (
 <div key={i} className={`w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:${-0.3 + i * 0.15}s]`} />
 ))}
 </div>
 </div>
 </div>
 )}
 <div ref={chatEndRef} />
 </div>

 {/* Quick Suggestions - Moved to input area for better UX */}

 {/* Input Area */}
 <div className="p-8 bg-slate-900/40 backdrop-blur-3xl border-t border-white/5 space-y-6">
 <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide no-scrollbar">
 {[
 "Generate 10 MCQs on DBMS Architecture",
 "Top performers in ECE 3rd Year",
 "Create a 5-question test on Python Loops",
 "Evaluate pending submissions",
 "Compare CSE vs IT attendance"
 ].map((s, i) => (
 <button 
 key={i} 
 onClick={() => handleSend(s)}
 className="whitespace-nowrap px-6 py-2.5 bg-slate-950/50 border border-white/5 rounded-2xl text-4xl font-black font-black font-black text-slate-400 hover:text-white hover:border-white/20 transition-all shadow-sm"
 >
 {s}
 </button>
 ))}
 </div>

 <div className="relative group">
 <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity" />
 <div className="flex items-center gap-4 bg-slate-950/80 rounded-[2.5rem] border-2 border-white/5 group-focus-within:border-emerald-500/50 p-3 pl-8 transition-all shadow-2xl backdrop-blur-xl">
 <input
 type="text"
 className="flex-1 bg-transparent border-none focus:outline-none text-[15px] font-medium text-slate-100 placeholder:text-slate-600"
 placeholder="Deploy AI agent... (e.g., 'Generate 10 MCQ for Java')"
 value={input}
 onChange={(e) => setInput(e.target.value)}
 onKeyDown={(e) => e.key === "Enter" && handleSend()}
 />
 <button 
 onClick={() => handleSend()}
 className="w-16 h-16 bg-gradient-to-tr from-emerald-600 to-emerald-400 hover:from-emerald-500 hover:to-emerald-300 text-white rounded-full flex items-center justify-center transition-all shadow-xl shadow-emerald-900/20 active:scale-90"
 >
 <Send size={28} />
 </button>
 </div>
 </div>
 </div>
 </div>
 );
}
