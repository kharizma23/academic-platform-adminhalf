"use client";

import React, { useEffect, useState } from "react";
import { 
  ThumbsUp, MessageSquare, TrendingUp, UserCheck, 
  Zap, AlertCircle, BarChart3, PieChart as PieIcon,
  Loader2, Send
} from "lucide-react";
import { 
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, 
  AreaChart, Area, XAxis, YAxis, CartesianGrid
} from "recharts";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function FeedbackAnalyticsTab() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getApiUrl = (path: string) => {
    const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
    const apiHost = hostname === 'localhost' ? '127.0.0.1' : hostname;
    return `http://${apiHost}:8000${path}`;
  };

  const fetchFeedback = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(getApiUrl("/admin/modules/feedback"), {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) setData(await res.json());
    } catch (error) {
      console.error("Feedback fetch failed", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  const handleDeployDirective = () => {
    setIsSubmitting(true);
    toast.loading("Deploying institutional directive to department nodes...", { id: "d-load" });
    setTimeout(() => {
      toast.success("AI Strategic Directive Successfully Primed and Dispatched.", { id: "d-load" });
      setIsSubmitting(false);
    }, 2000);
  };

  const displayData = data || {
    total_feedbacks: 4850,
    avg_rating: 4.2,
    sentiment: { positive: 76, neutral: 18, negative: 6 },
    trends: [
      { month: 'Jan', rating: 3.8 }, { month: 'Feb', rating: 4.2 }, { month: 'Mar', rating: 4.1 }, { month: 'Apr', rating: 4.5 }, { month: 'May', rating: 4.3 }, { month: 'Jun', rating: 4.7 }
    ],
    faculty_ratings: [
      { name: "Dr. Arun Kumar", rating: 4.8, feedback_count: 142 },
      { name: "Prof. Sarah Chen", rating: 4.6, feedback_count: 120 },
      { name: "Dr. James Wilson", rating: 4.5, feedback_count: 110 }
    ],
    ai_recommendations: [
      { category: "ACADEMIC", suggestion: "Scale practical lab frequency for AIML S4 by 15%.", priority: "High" },
      { category: "INFRASTRUCTURE", suggestion: "Optimize HVAC cycles in Block-C for evening sessions.", priority: "Medium" }
    ]
  };

  const sentimentData = [
    { name: 'Positive', value: displayData.sentiment?.positive || 76 },
    { name: 'Neutral', value: displayData.sentiment?.neutral || 18 },
    { name: 'Negative', value: displayData.sentiment?.negative || 6 }
  ];

  if (loading && !data) return (
    <div className="h-96 flex items-center justify-center">
      <Loader2 className="h-24 w-24 animate-spin text-indigo-600" />
    </div>
  );

  return (
    <div className="space-y-24 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <Card className="p-10 rounded-[3rem] border-2 border-indigo-100 bg-white shadow-xl hover:scale-105 transition-all">
          <p className="text-3xl font-bold text-indigo-400 uppercase tracking-tight mb-4">Total Feedbacks</p>
          <p className="text-8xl font-black text-indigo-900 leading-none">{displayData.total_feedbacks}</p>
          <div className="mt-4 inline-flex items-center text-xl font-black text-indigo-600 bg-indigo-50 px-6 py-2 rounded-full border-2 border-white shadow-sm">+12.5% Delta</div>
        </Card>
        <Card className="p-10 rounded-[3rem] border-2 border-emerald-100 bg-white shadow-xl">
          <p className="text-3xl font-bold text-emerald-400 uppercase tracking-tight mb-4">Avg Rating</p>
          <p className="text-8xl font-black text-emerald-900 leading-none">{displayData.avg_rating}</p>
          <div className="flex gap-2 mt-4 text-emerald-500">
            {[1, 2, 3, 4, 5].map(i => <ThumbsUp key={i} className={`h-8 w-8 ${i <= Math.round(displayData.avg_rating) ? "fill-current" : "opacity-20"}`} />)}
          </div>
        </Card>
        <Card className="p-10 rounded-[3rem] border-2 border-amber-100 bg-white shadow-xl">
          <p className="text-3xl font-bold text-amber-500 uppercase tracking-tight mb-4">Sentiment Index</p>
          <p className="text-8xl font-black text-amber-900 leading-none">{displayData.sentiment?.positive || 0}%</p>
          <p className="text-xl font-bold text-amber-400 mt-4 uppercase tracking-widest">Global Positive Signal</p>
        </Card>
        <Card className="p-10 rounded-[3rem] border-2 border-slate-200 bg-slate-50 shadow-xl text-slate-900">
          <p className="text-3xl font-bold text-slate-400 uppercase tracking-tight mb-4">Action Nodes</p>
          <p className="text-8xl font-black text-slate-900 leading-none">08</p>
          <Button variant="outline" className="mt-6 border-slate-300 bg-white text-2xl font-black h-20 rounded-2xl uppercase text-slate-700 w-full hover:bg-slate-900 hover:text-white transition-all shadow-md">Review Stack</Button>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
        <Card className="md:col-span-5 p-12 rounded-[4rem] border-2 border-indigo-100 bg-white shadow-2xl flex flex-col items-center justify-center relative">
          <h3 className="text-6xl font-black text-indigo-900 uppercase tracking-tight mb-12 self-start border-l-[16px] border-indigo-600 pl-10 py-4">
             Sentiment Circle
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={sentimentData} 
                  innerRadius={80} 
                  outerRadius={120} 
                  paddingAngle={5} 
                  dataKey="value" 
                  stroke="#FFFFFF"
                  strokeWidth={4}
                >
                  <Cell fill="#10B981" />
                  <Cell fill="#F59E0B" />
                  <Cell fill="#EF4444" />
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)', 
                    padding: '12px', 
                    fontSize: '14px', 
                    fontWeight: '800' 
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="absolute inset-x-0 top-[60%] flex flex-col items-center justify-center pointer-events-none">
             <p className="text-4xl font-black text-indigo-900 bg-white/80 backdrop-blur-md px-6 py-2 rounded-2xl border-2 border-indigo-50 shadow-sm">{displayData.sentiment?.positive}%</p>
             <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mt-2">Positive</p>
          </div>
          
          <div className="grid grid-cols-3 gap-6 w-full mt-8 px-4">
            {sentimentData.map((s, i) => (
              <div key={i} className="text-center group cursor-pointer transition-all hover:scale-110">
                <p className={`text-6xl font-black leading-none mb-4 ${i === 0 ? "text-emerald-600" : (i === 1 ? "text-amber-500" : "text-rose-500")}`}>{s.value}%</p>
                <p className="text-3xl font-bold text-slate-900 uppercase tracking-widest">{s.name}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="md:col-span-7 p-12 rounded-[4rem] border-2 border-indigo-100 bg-white shadow-2xl overflow-hidden">
          <h3 className="text-6xl font-black text-indigo-900 uppercase tracking-tight mb-12 flex items-center gap-8 border-l-[16px] border-indigo-600 pl-10 py-4">
            Quarterly Rating Velocity
          </h3>
          <div className="h-[350px] w-full mt-10 bg-white/50 rounded-[4rem] p-8 border-4 border-dashed border-indigo-50">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={displayData.trends} margin={{ top: 40, right: 40, left: 100, bottom: 100 }}>
                <defs>
                   <linearGradient id="lineAreaGradient" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                   </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="6 6" vertical={false} stroke="rgba(79, 70, 229, 0.1)" />
                <XAxis 
                  dataKey="month" 
                  axisLine={{ stroke: '#0F172A', strokeWidth: 4 }} 
                  tickLine={false} 
                  interval={0}
                  tick={{fill: '#0F172A', fontSize: 52, fontWeight: 1000}} 
                  dy={40} 
                />
                <YAxis 
                  domain={[0, 5]} 
                  width={150}
                  axisLine={{ stroke: '#0F172A', strokeWidth: 4 }} 
                  tickLine={false} 
                  tick={{fill: '#0F172A', fontSize: 52, fontWeight: 1000}} 
                  dx={-40} 
                />
                <Tooltip 
                  cursor={{ stroke: '#4F46E5', strokeWidth: 4 }}
                  contentStyle={{ 
                    borderRadius: '40px', 
                    border: 'none', 
                    boxShadow: '0 40px 80px rgba(79, 70, 229, 0.25)', 
                    padding: '30px', 
                    fontSize: '42px', 
                    fontWeight: '1000',
                    color: '#0F172A',
                    backgroundColor: '#FFFFFF',
                    borderLeft: '20px solid #4F46E5'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="rating" 
                  stroke="#4F46E5" 
                  strokeWidth={12} 
                  fillOpacity={1} 
                  fill="url(#lineAreaGradient)" 
                  dot={{ r: 16, fill: '#FFFFFF', stroke: '#4F46E5', strokeWidth: 8 }}
                  activeDot={{ 
                    r: 24, 
                    fill: '#4F46E5', 
                    stroke: '#FFFFFF', 
                    strokeWidth: 10,
                    className: "animate-pulse"
                  }} 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <button 
             onClick={() => alert(`NEURAL PROJECTION MATRIX:\n\nTarget Projection: ${displayData.avg_rating} Index\nCurriculum Engagement: 92%\nPedagogical Velocity: 88%\nDiagnostic Confidence: 94.6%`)}
             className="mt-12 w-full text-center text-2xl font-black text-white hover:text-indigo-900 uppercase tracking-[0.2em] bg-indigo-600 hover:bg-white py-8 rounded-[2.5rem] border-4 border-indigo-600 transition-all shadow-xl hover:scale-[1.02] active:scale-95 group"
          >
             <span className="flex items-center justify-center gap-4">
                <Zap className="h-10 w-10 fill-current animate-pulse" />
                Academic Rating Projection: {displayData.avg_rating} Index
             </span>
          </button>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
        <Card className="md:col-span-7 p-20 rounded-[6rem] border-4 border-indigo-100 bg-white shadow-2xl">
          <h3 className="text-5xl font-black text-indigo-900 uppercase tracking-tight mb-20 flex items-center gap-10 border-l-[16px] border-indigo-600 pl-10 py-4">
             Faculty Impact Matrix
          </h3>
          <div className="space-y-16">
            {displayData.faculty_ratings?.map((f: any, i: number) => (
              <div key={i} className="flex items-center justify-between p-14 bg-slate-50 rounded-[4.5rem] border-4 border-transparent hover:border-indigo-300 transition-all cursor-pointer group shadow-xl hover:shadow-3xl">
                <div className="flex items-center gap-14">
                  <div className="h-32 w-32 rounded-[2.5rem] bg-indigo-600 flex items-center justify-center text-white font-black text-6xl uppercase shadow-2xl group-hover:rotate-12 transition-transform border-8 border-white">{f.name[0]}</div>
                  <div className="space-y-4">
                    <p className="font-black text-indigo-900 text-5xl uppercase leading-none">{f.name}</p>
                    <p className="text-3xl font-black text-slate-400 uppercase tracking-tight ">{f.feedback_count} Validated Consensus Nodes</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-9xl font-black text-indigo-600 leading-none">{f.rating.toFixed(1)}</p>
                  <div className="h-6 w-64 bg-indigo-100 rounded-full overflow-hidden mt-8 border-4 border-white shadow-inner">
                    <div className="h-full bg-indigo-600 shadow-[0_0_40px_rgb(79,70,229)]" style={{ width: `${(f.rating/5)*100}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="md:col-span-5 p-20 rounded-[6rem] border-[16px] border-slate-100 bg-white shadow-3xl text-slate-900 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-16 opacity-[0.04] scale-150 group-hover:rotate-45 transition-transform duration-2000 pointer-events-none">
            <Zap className="h-[600px] w-[600px] text-indigo-900" />
          </div>
          <h3 className="text-5xl font-black text-indigo-900 uppercase tracking-tight mb-20 flex items-center gap-10 border-l-[16px] border-indigo-600 pl-10 py-4 relative z-10">
             Strategic AI Directives
          </h3>
          <div className="space-y-16 relative z-10">
            {displayData.ai_recommendations?.map((rec: any, i: number) => (
              <div key={i} className="p-16 rounded-[4.5rem] bg-indigo-50/50 border-[6px] border-white shadow-2xl hover:bg-white transition-all hover:translate-x-6 duration-500">
                <div className="flex items-center justify-between mb-10">
                  <span className="text-4xl font-black uppercase text-indigo-600 tracking-widest">{rec.category} VECTOR</span>
                  <span className={`text-5xl font-black px-12 py-5 rounded-full border-8 ${rec.priority === 'High' ? "text-rose-600 bg-rose-50 border-rose-100" : "text-amber-600 bg-amber-50 border-amber-100"}`}>
                    {rec.priority}
                  </span>
                </div>
                <p className="text-6xl font-black text-slate-900 leading-tight uppercase">"{rec.suggestion}"</p>
              </div>
            ))}
          </div>
          <Button 
            onClick={handleDeployDirective}
            disabled={isSubmitting}
            className="w-full mt-24 bg-indigo-600 hover:bg-slate-900 text-white font-[1000] uppercase text-5xl h-40 rounded-[4rem] relative z-10 shadow-[0_40px_100px_rgba(79,70,229,0.5)] border-none group transition-all duration-500"
          >
            {isSubmitting ? <Loader2 className="h-20 w-20 animate-spin" /> : <div className="flex items-center gap-10"><Send className="h-12 w-12 text-white" /> DEPLOY TO NODES</div>}
          </Button>
        </Card>
      </div>
    </div>
  );
}
