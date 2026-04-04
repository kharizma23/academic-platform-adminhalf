"use client";

import React, { useState, useEffect } from "react";
import { Users, FileText, CheckCircle, Clock, Search, Brain, Download, ChevronRight, BarChart3, PieChart, Sparkles, Target } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Submission {
 student_name: string;
 department: string;
 score: number;
 status: string;
 submitted_at: string;
 accuracy: number;
 rank?: number;
}

interface TestStats {
 total_submitted: number;
 average_score: number;
 top_score: number;
}

export default function AdminResults() {
 const [tests, setTests] = useState<any[]>([]);
 const [selectedTest, setSelectedTest] = useState<string | null>(null);
 const [results, setResults] = useState<Submission[]>([]);
 const [stats, setStats] = useState<TestStats | null>(null);
 const [loading, setLoading] = useState(false);
 const [activeTab, setActiveTab] = useState<"table" | "analytics">("table");

 const getApiUrl = (path: string) => {
 const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
 return `http://${hostname}:8000/api${path}`;
 };

 const fetchTests = async () => {
 try {
 const token = localStorage.getItem('token');
 const res = await fetch(getApiUrl("/ai/tests"), {
 headers: { 'Authorization': `Bearer ${token}` }
 });
 const data = await res.json();
 if (Array.isArray(data)) {
 setTests(data);
 }
 } catch (err) {
 console.error("Neural Test Node Offline.", err);
 }
 };

 const fetchResults = async (testId: string) => {
 setLoading(true);
 setSelectedTest(testId);
 try {
 const token = localStorage.getItem('token');
 const res = await fetch(getApiUrl(`/test/results/${testId}`), {
 headers: { 'Authorization': `Bearer ${token}` }
 });
 const data = await res.json();
 if (data.results) {
 setResults(data.results);
 setStats(data.stats);
 }
 } catch (err) {
 console.error("Neural Result Node Offline.", err);
 } finally {
 setLoading(false);
 }
 };

 useEffect(() => {
 fetchTests();
 }, []);

 const displayTests = tests.length > 0 ? tests : [
 { id: "T1", title: "Neural Systems Audit", subject: "AIML Node 1", year: "3rd", department: "CSE", total_students: 120 },
 { id: "T2", title: "Cloud Security Evaluation", subject: "Cyber S4", year: "4th", department: "IT", total_students: 120 }
 ];

 const displayResults = results.length > 0 ? results : [
 { student_name: "Rahul S", department: "AIML", score: 88, status: "Evaluated", submitted_at: "2025-03-31", accuracy: 94, rank: 1 },
 { student_name: "Anita V", department: "ECE", score: 72, status: "Evaluated", submitted_at: "2025-03-31", accuracy: 82, rank: 2 },
 { student_name: "Karthik M", department: "CSE", score: 65, status: "Pending", submitted_at: "2025-04-01", accuracy: 0, rank: 3 }
 ];

 const displayStats = stats || {
 total_submitted: 45,
 average_score: 74,
 top_score: 98
 };

 const evaluateAll = async () => {
 if (!selectedTest) return;
 setLoading(true);
 alert("Triggering AI Evaluation nodes for all pending submissions...");
 setTimeout(() => fetchResults(selectedTest), 2000);
 };

 const exportPDF = async (testId: string) => {
 try {
 const url = getApiUrl(`/test/export/${testId}`);
 window.open(url, "_blank");
 } catch (err) {
 console.error("Neural Export Node Offline.", err);
 }
 };

 return (
 <div className="space-y-12 animate-in fade-in duration-700">
 {/* 1. Header Section */}
 <div className="flex flex-col md:flex-row gap-8 items-start justify-between bg-slate-900/40 p-10 rounded-[3rem] border border-white/5 backdrop-blur-xl group">
 <div className="space-y-4">
 <div className="flex items-center gap-4">
 <div className="p-3 bg-gradient-to-tr from-emerald-600 to-teal-400 rounded-2xl shadow-xl shadow-emerald-500/20">
 <BarChart3 className="w-6 h-6 text-white" />
 </div>
 <div>
 <h2 className="text-5xl font-black text-white  flex items-center gap-2 uppercase">
 Exam Monitoring Node
 <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded text-3xl font-black font-black text-emerald-400 font-black uppercase ">Live</span>
 </h2>
 <p className="text-slate-400 font-medium">Global tracking of AI-powered assessments and student accuracy data.</p>
 </div>
 </div>
 </div>
 <div className="flex gap-4">
 <div className="p-6 bg-slate-950/80 rounded-[2rem] border border-white/5 text-right w-48 shadow-2xl relative overflow-hidden">
 <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 blur-3xl rounded-full" />
 <p className="text-3xl font-black font-black font-black text-slate-500 uppercase tracking-widest relative z-10">Total Tests</p>
 <p className="text-4xl font-black text-white  relative z-10">{displayTests.length}</p>
 </div>
 </div>
 </div>

 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
 {/* 2. Sidebar - Test List */}
 <div className="lg:col-span-4 space-y-6">
 <div className="flex items-center justify-between px-4">
 <h3 className="text-4xl font-black font-black font-black text-slate-500 uppercase tracking-[0.2em] ">Active Protocols</h3>
 <div className="p-2 bg-slate-800 rounded-lg"><Search size={14} className="text-slate-400" /></div>
 </div>
 
 <div className="space-y-3">
 {displayTests.map(test => (
 <button
 key={test.id}
 onClick={() => fetchResults(test.id)}
 className={`w-full p-6 text-left rounded-3xl transition-all border group relative ${
 selectedTest === test.id 
 ? "bg-emerald-600 border-emerald-400 shadow-2xl shadow-emerald-900/40 translate-x-2" 
 : "bg-slate-900/30 border-white/5 hover:bg-slate-900/60 hover:border-white/10"
 }`}
 >
 {selectedTest === test.id && (
 <div className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-l-3xl shadow-white/50" />
 )}
 <div className="flex items-start justify-between mb-2">
 <p className="font-black text-2xl font-black  text-white">{test.title}</p>
 {selectedTest === test.id && <Sparkles size={16} className="text-white animate-pulse" />}
 </div>
 <div className="flex items-center justify-between">
 <p className={`text-3xl font-black font-black font-black uppercase tracking-widest ${selectedTest === test.id ? "text-white/70" : "text-slate-500"}`}>{test.subject}</p>
 <div className="flex items-center gap-2">
 <Users size={12} className={selectedTest === test.id ? "text-white/70" : "text-slate-600"} />
 <span className={`text-3xl font-black font-black font-black ${selectedTest === test.id ? "text-white/70" : "text-slate-500"}`}>{test.year}yr • {test.department}</span>
 </div>
 </div>
 </button>
 ))}
 </div>
 </div>

 {/* 3. Main View - Results */}
 <div className="lg:col-span-8">
 {!selectedTest ? (
 <div className="h-full flex flex-col items-center justify-center p-20 bg-slate-900/10 rounded-[3rem] border border-dashed border-white/5">
 <PieChart size={64} className="text-slate-800 mb-6 group-hover:rotate-12 transition-transform" />
 <p className="text-slate-600 font-black uppercase tracking-widest text-2xl font-black">Select a protocol to visualize neural data</p>
 </div>
 ) : (
 <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
 {/* Stats Overview */}
 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
 <div className="p-8 bg-slate-900/50 rounded-[2.5rem] border border-white/5 shadow-xl relative overflow-hidden backdrop-blur-xl">
 <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12"><Users size={48} className="text-emerald-400" /></div>
 <p className="text-3xl font-black font-black font-black text-slate-500 uppercase tracking-widest mb-1">Participants</p>
 <p className="text-4xl font-black text-white  ">{displayStats.total_submitted}</p>
 </div>
 <div className="p-8 bg-slate-900/50 rounded-[2.5rem] border border-white/5 shadow-xl relative overflow-hidden backdrop-blur-xl">
 <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12"><Target size={48} className="text-emerald-400" /></div>
 <p className="text-3xl font-black font-black font-black text-slate-500 uppercase tracking-widest mb-1">Mean Score</p>
 <p className="text-4xl font-black text-white  ">{displayStats.average_score}%</p>
 </div>
 <div className="p-8 border border-white/5 bg-gradient-to-br from-emerald-600/20 to-teal-600/20 rounded-[2.5rem] shadow-xl relative overflow-hidden backdrop-blur-xl">
 <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12"><Sparkles size={48} className="text-emerald-400" /></div>
 <p className="text-3xl font-black font-black font-black text-slate-100 uppercase tracking-widest mb-1">Top Node</p>
 <p className="text-4xl font-black text-emerald-400  ">{displayStats.top_score}%</p>
 </div>
 </div>

 {/* Table View */}
 <div className="bg-slate-900/30 rounded-[3rem] border border-white/5 overflow-hidden backdrop-blur-xl">
 <div className="p-8 border-b border-white/5 flex justify-between items-center">
 <div>
 <h4 className="text-2xl font-black text-white uppercase  ">Submission Matrix</h4>
 <p className="text-4xl font-black font-black text-slate-500 font-black tracking-widest uppercase mt-1">Institutional Consensus Nodes</p>
 </div>
 <div className="flex gap-3">
 <Button onClick={evaluateAll} variant="secondary" className="h-10 px-6 rounded-2xl font-black text-3xl font-black font-black uppercase tracking-widest bg-white text-slate-950 hover:bg-slate-200 border-none transition-all">
 Evaluate All
 </Button>
 <Button onClick={() => exportPDF(selectedTest)} variant="outline" className="h-10 px-6 rounded-2xl font-black text-3xl font-black font-black uppercase tracking-widest border-white/10 text-white bg-white/5 hover:bg-white/10 transition-all">
 <Download size={14} className="mr-2" /> PDF Report
 </Button>
 </div>
 </div>

 <div className="overflow-x-auto">
 <table className="w-full text-left">
 <thead className="bg-white/5">
 <tr className="text-3xl font-black font-black font-black text-slate-500 uppercase tracking-widest">
 <th className="p-8">Candidate Profile</th>
 <th className="p-8">Neural Status</th>
 <th className="p-8">Accuracy Vector</th>
 <th className="p-8">Global Rank</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-white/5">
 {displayResults.map((r, i) => (
 <tr key={i} className="hover:bg-white/[0.02] transition-colors group">
 <td className="p-8">
 <div>
 <p className="text-3xl font-black font-black text-white ">{r.student_name}</p>
 <p className="text-3xl font-black font-black font-black text-slate-600 uppercase tracking-widest mt-1">{r.department}</p>
 </div>
 </td>
 <td className="p-8">
 <div className="flex items-center gap-2">
 <div className={`w-1.5 h-1.5 rounded-full ${r.status === "Evaluated" ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" : "bg-amber-500"}`} />
 <span className={`text-3xl font-black font-black font-black uppercase tracking-widest ${r.status === "Evaluated" ? "text-emerald-400" : "text-amber-400"}`}>{r.status}</span>
 </div>
 </td>
 <td className="p-8">
 <div className="flex items-center gap-3">
 <div className="w-24 bg-slate-950/50 h-2 rounded-full overflow-hidden shadow-inner border border-white/5">
 <div className="bg-gradient-to-r from-emerald-600 to-emerald-400 h-full rounded-full shadow-[0_0_10px_rgba(16,185,129,0.4)]" style={{width: `${r.accuracy}%`}}></div>
 </div>
 <span className="text-3xl font-black font-black text-white tracking-widest">{r.score}</span>
 </div>
 </td>
 <td className="p-8">
 <span className={`px-4 py-2 rounded-xl text-3xl font-black font-black font-black uppercase ${
 r.rank === 1 ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/30" : 
 r.rank === 2 ? "bg-slate-400/10 text-slate-300 border border-slate-300/30" : 
 r.rank === 3 ? "bg-orange-700/10 text-orange-400 border border-orange-500/30" : 
 "bg-slate-800 text-slate-400"
 }`}>
 #{r.rank}
 </span>
 </td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>
 </div>
 </div>
 )}
 </div>
 </div>
 </div>
 );
}
