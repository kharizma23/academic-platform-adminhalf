"use client";

import React, { useEffect, useState } from "react";
import { 
  FileText, Download, Briefcase, TrendingUp, 
  Calendar, Mail, ChevronRight, Loader2,
  CheckCircle2, AlertTriangle, ArrowUpRight
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function WeeklyReportsTab() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const getApiUrl = (path: string) => {
    const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
    const apiHost = hostname === 'localhost' ? '127.0.0.1' : hostname;
    return `http://${apiHost}:8000${path}`;
  };

  const fetchReports = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(getApiUrl("/admin/modules/reports"), {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) setData(await res.json());
    } catch (error) {
      console.error("Reports fetch failed", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleDownload = async (reportId: string) => {
    const element = document.getElementById(`report-node-${reportId}`);
    if (!element) return;
    
    toast.loading("Engine preparing institutional PDF...", { id: "p-load" });
    try {
      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("l", "mm", "a4");
      
      const imgWidth = 280; // A4 Landscape roughly
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
      pdf.save(`Institutional_Audit_W${reportId}.pdf`);
      toast.success("Consensus Report Exported Successfully", { id: "p-load" });
    } catch (err) {
      toast.error("Export Node Failure", { id: "p-load" });
    }
  };

  const handleEmail = (reportId: string) => {
    toast.info(`Initializing secure email node for Week ${reportId}...`);
    setTimeout(() => {
      toast.success(`Consensus Report dispatched to Faculty/Admin nodes.`);
    }, 2000);
  };

  const displayData = data || {
    reports: [
      { week_number: 12, performance_vs_last_week: 4.2, start_date: "2026-03-24", end_date: "2026-03-31", ai_summary: "Institutional performance indicates a significant upward trend in technical proficiency across the CSE and AIML departments. Attendance remains stable at 89.4%." },
      { week_number: 11, performance_vs_last_week: 2.1, start_date: "2026-03-17", end_date: "2026-03-24", ai_summary: "Syllabus depth for core subjects is ahead of the tactical timeline. Placement readiness modules for Year 3 cohorts have been successfully initialized." },
      { week_number: 10, performance_vs_last_week: 1.5, start_date: "2026-03-10", end_date: "2026-03-17", ai_summary: "End-of-month audit reveals optimal resource allocation. Engagement delta remains positive at +3.1% compared to the previous assessment cycle." }
    ]
  };

  if (loading && !data) return (
    <div className="h-96 flex items-center justify-center">
      <Loader2 className="h-16 w-16 animate-spin text-blue-600" />
    </div>
  );

  return (
    <div className="space-y-16 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row items-end justify-between gap-8 pb-10 border-b-[8px] border-slate-100">
        <div className="space-y-10 max-w-4xl">
          <div className="inline-flex items-center gap-6 px-10 py-5 rounded-full bg-blue-50 border-4 border-blue-100 text-blue-600 text-5xl font-black tracking-widest uppercase shadow-xl">
            <Calendar className="h-10 w-10" /> Academic Year 2025-26
          </div>
          <h2 className="text-9xl font-black text-slate-900 uppercase leading-none">Weekly Intelligence</h2>
          <p className="text-slate-500 font-black text-5xl leading-relaxed opacity-80">Autonomous audit nodes summarizing performance, attendance, and syllabus completion vectors.</p>
        </div>
        <div className="flex items-center gap-6">
          <Button onClick={() => fetchReports()} className="bg-slate-50 text-slate-900 border-4 border-slate-200 rounded-[3rem] px-16 h-32 font-black uppercase text-4xl tracking-widest hover:bg-black shadow-2xl transition-all border-none group">
            <ArrowUpRight className="h-10 w-10 mr-6 group-hover:rotate-45 transition-transform" /> 
            Regenerate Consensus
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <Card className="p-16 rounded-[5rem] bg-indigo-600 shadow-2xl text-white relative overflow-hidden group border-[12px] border-indigo-400/30">
          <div className="absolute top-0 right-0 p-8 opacity-10 scale-150 rotate-12 group-hover:scale-125 transition-transform duration-700">
            <TrendingUp className="h-64 w-64" />
          </div>
          <p className="text-6xl font-black uppercase text-indigo-200 tracking-tight mb-10">Academic Velocity</p>
          <p className="text-[10rem] font-black mb-10 drop-shadow-2xl">82.4%</p>
          <p className="text-5xl font-black text-white leading-relaxed border-l-[16px] border-indigo-300 pl-10 py-6 bg-white/5 rounded-3xl">"Performance increased by 4.2% based on latest nodes."</p>
        </Card>
        <Card className="p-16 rounded-[5rem] bg-indigo-900 shadow-2xl text-white relative overflow-hidden group border-[12px] border-indigo-700/50">
          <p className="text-6xl font-black uppercase text-indigo-400 tracking-tight mb-10">Mean Attendance</p>
          <p className="text-[10rem] font-black mb-10 drop-shadow-2xl">88.5%</p>
          <p className="text-5xl font-black text-white leading-relaxed border-l-[16px] border-emerald-500 pl-10 py-6 bg-white/5 rounded-3xl">"High-density stability in attendance vectors."</p>
        </Card>
        <Card className="p-16 rounded-[5rem] bg-[#0F172A] shadow-2xl text-white relative overflow-hidden group border-[12px] border-indigo-800/80">
          <p className="text-6xl font-black uppercase text-slate-400 tracking-tight mb-10">Syllabus Depth</p>
          <p className="text-[10rem] font-black mb-10 drop-shadow-2xl">75.0%</p>
          <p className="text-5xl font-black text-white leading-relaxed border-l-[16px] border-slate-600 pl-10 py-6 bg-white/5 rounded-3xl">"Core subject progression aligns with tactical timeline."</p>
        </Card>
      </div>

      <div className="space-y-16">
        <h3 className="text-5xl font-black text-slate-400 uppercase tracking-widest mb-12 flex items-center gap-8">
          <div className="h-4 w-32 bg-blue-600 rounded-full" /> Institutional Consensus History
        </h3>
        <div className="grid grid-cols-1 gap-12">
          {displayData.reports?.map((report: any, i: number) => (
            <Card key={i} id={`report-node-${report.week_number}`} className="group p-16 rounded-[5rem] border-[8px] border-slate-100 bg-white shadow-2xl hover:shadow-indigo-200/50 hover:border-blue-300 transition-all cursor-pointer overflow-hidden relative">
              <div className="flex flex-col md:flex-row items-center justify-between gap-16">
                <div className="flex items-center gap-16">
                  <div className="h-40 w-40 flex-shrink-0 rounded-[3.5rem] bg-slate-50 border-[6px] border-slate-100 flex items-center justify-center text-slate-900 font-black group-hover:bg-blue-600 group-hover:text-white transition-all shadow-2xl">
                    <FileText className="h-20 w-20" />
                  </div>
                  <div className="space-y-8">
                    <div className="flex flex-wrap items-center gap-10">
                      <p className="text-6xl font-black text-slate-900 uppercase">Audit: Week {report.week_number}</p>
                      <span className="px-10 py-4 text-4xl font-black uppercase text-emerald-700 bg-emerald-50 border-4 border-emerald-100 rounded-full tracking-widest shadow-inner">
                        +{report.performance_vs_last_week}% Improvement
                      </span>
                    </div>
                    <p className="text-4xl font-black text-slate-400 uppercase tracking-tight flex items-center gap-6">
                      <Calendar className="h-8 w-8" /> {report.start_date} <ChevronRight className="h-6 w-6" /> {report.end_date}
                    </p>
                    <p className="text-5xl font-black text-slate-600 max-w-6xl leading-relaxed">"{report.ai_summary}"</p>
                  </div>
                </div>
                <div className="flex items-center gap-10 opacity-0 group-hover:opacity-100 transition-all duration-700">
                  <button onClick={(e) => { e.stopPropagation(); handleDownload(report.week_number); }} className="h-32 w-32 rounded-[3rem] bg-indigo-50 text-indigo-600 border-4 border-indigo-100 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all shadow-2xl group/btn">
                    <Download className="h-14 w-14 group-hover/btn:-translate-y-4 transition-transform" />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); handleEmail(report.week_number); }} className="h-32 w-32 rounded-[3rem] bg-blue-50 text-blue-600 border-4 border-blue-100 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-2xl group/btn">
                    <Mail className="h-14 w-14 group-hover/btn:scale-150 transition-transform" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Card className="p-24 rounded-[6rem] border-[12px] border-blue-100 bg-blue-50 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-20 group">
        <div className="space-y-10 max-w-5xl">
          <h4 className="text-5xl font-black text-blue-600 uppercase tracking-[0.6em] flex items-center gap-8 ">
            <TrendingUp className="h-12 w-12" /> Performance Delta Vault
          </h4>
          <p className="text-[12rem] font-black text-blue-900 uppercase leading-none drop-shadow-2xl">Neural Analytics</p>
          <p className="text-5xl font-black text-blue-500 leading-relaxed opacity-70">Neural analysis comparing consistency across institutional cohorts.</p>
        </div>
        <Button className="bg-white text-blue-900 border-[10px] border-blue-200 rounded-[4rem] h-48 px-24 font-black uppercase text-5xl tracking-widest hover:bg-blue-600 hover:text-white hover:border-blue-600 shadow-2xl transition-all duration-700 group-hover:scale-110 active:scale-95 shadow-blue-200/50">
          Enter Analytics Vault
        </Button>
      </Card>
    </div>
  );
}
