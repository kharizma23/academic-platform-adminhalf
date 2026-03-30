"use client";
import React, { useState } from "react";
import {
  ChevronLeft, Mail, BookOpen, Award, AlertTriangle, Activity,
  TrendingUp, MessageSquare, ThumbsUp, ThumbsDown, Clock, Star
} from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
  PieChart, Pie, LineChart, Line, CartesianGrid, Legend
} from "recharts";
import { fetchFacultyDetail, assignIntervention } from "@/lib/api-faculty";
import { useEffect } from "react";

interface Props {
  facultyId: string;
  onBack: () => void;
}

export default function FacultyDetailView({ facultyId, onBack }: Props) {
  const [faculty, setFaculty] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [showModal, setShowModal] = React.useState(false);
  const [intType, setIntType] = React.useState("Training");
  const [description, setDescription] = React.useState("");

  useEffect(() => {
    setLoading(true);
    fetchFacultyDetail(facultyId).then(d => { setFaculty(d); setLoading(false); }).catch(() => setLoading(false));
  }, [facultyId]);

  const handleAssign = async () => {
    try {
      await assignIntervention({ faculty_id: facultyId, type: intType, description });
      setShowModal(false);
      setDescription("");
      alert("Intervention Assigned Successfully!");
    } catch { alert("Failed to assign intervention."); }
  };

  if (loading) return <div className="flex h-[50vh] items-center justify-center"><Activity className="h-12 w-12 text-[#4D7C0F] animate-pulse" /></div>;
  if (!faculty) return <div className="p-8 text-center text-gray-500 font-bold">Faculty not found.</div>;

  const sentimentData = [
    { name: "Positive", value: faculty.feedback_analytics?.sentiment_distribution?.Positive ?? 0, color: "#10B981" },
    { name: "Negative", value: faculty.feedback_analytics?.sentiment_distribution?.Negative ?? 0, color: "#EF4444" },
    { name: "Neutral", value: faculty.feedback_analytics?.sentiment_distribution?.Neutral ?? 0, color: "#F59E0B" },
  ];

  const perfData = [
    { name: "Before", value: (faculty.performance?.pass_rate ?? 70) - 10 },
    { name: "After", value: faculty.performance?.pass_rate ?? 80 },
  ];

  return (
    <div className="space-y-8">
      {/* Back nav */}
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors shadow-md">
          <ChevronLeft className="h-6 w-6 text-gray-700" />
        </button>
        <h1 className="text-2xl font-black uppercase tracking-tight">Faculty Profile: {faculty.name}</h1>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Left: Bio */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-200">
            <div className="flex flex-col items-center text-center">
              <div className="h-24 w-24 bg-[#4D7C0F] rounded-3xl flex items-center justify-center text-white text-4xl font-black shadow-xl mb-5">
                {faculty.name?.charAt(0)}
              </div>
              <h2 className="text-xl font-black text-gray-900">{faculty.name}</h2>
              <p className="text-[#4D7C0F] font-black uppercase tracking-wider text-sm mt-1">{faculty.designation}</p>
              <span className="mt-3 px-4 py-1.5 bg-[#F8FAF5] border border-gray-100 rounded-full text-xs font-bold text-gray-500 uppercase tracking-widest">{faculty.department}</span>
              <div className="w-full grid grid-cols-2 gap-4 mt-6 bg-[#F8FAF5] p-5 rounded-2xl border border-gray-100">
                <div className="text-center">
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Feedback</p>
                  <p className="text-2xl font-black text-[#4D7C0F] mt-1">{faculty.rating}/5</p>
                </div>
                <div className="text-center">
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Impact</p>
                  <p className="text-2xl font-black text-gray-800 mt-1">{faculty.impact}%</p>
                </div>
              </div>
              <div className="w-full mt-5 space-y-3">
                <div className="flex items-center gap-3 text-gray-500 font-bold text-sm">
                  <Mail className="h-4 w-4 text-[#4D7C0F]" />
                  <span className="truncate">{faculty.email || `${facultyId}@college.edu`}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-500 font-bold text-sm">
                  <BookOpen className="h-4 w-4 text-[#4D7C0F]" />
                  <span>Skill: {faculty.primary_skill || "Engineering"}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-500 font-bold text-sm">
                  <Award className="h-4 w-4 text-[#4D7C0F]" />
                  <span>Projects: {faculty.projects_completed ?? 0} | Publications: {faculty.publications_count ?? 0}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Workload */}
          <div className="bg-[#1F2937] text-white rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-5 border-b border-white/10 pb-4">
              <Clock className="h-6 w-6 text-[#4D7C0F]" />
              <h3 className="text-base font-black uppercase tracking-widest">Workload Matrix</h3>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Classes/Week", value: faculty.workload?.classes_per_week ?? 0 },
                { label: "Subjects", value: faculty.workload?.total_subjects ?? 0 },
                { label: "Students", value: faculty.workload?.active_students ?? 0 },
              ].map((w, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-xl text-center hover:bg-white/10 transition-all">
                  <p className="text-3xl font-black text-[#4D7C0F]">{w.value}</p>
                  <p className="text-[9px] font-black text-gray-400 uppercase mt-1">{w.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Intervention */}
          <div className="bg-red-600 rounded-2xl p-6 text-white shadow-xl text-center">
            <AlertTriangle size={40} className="mx-auto mb-3 opacity-30" />
            <h3 className="text-lg font-black uppercase tracking-widest mb-2">Intervention</h3>
            <p className="text-sm opacity-80 mb-5">Assign corrective training or mentoring pathway.</p>
            <button onClick={() => setShowModal(true)} className="bg-white text-red-600 px-6 py-2.5 rounded-xl font-black uppercase text-sm hover:bg-gray-100 transition-all">Trigger Now</button>
          </div>
        </div>

        {/* Right: Charts */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          {/* Performance Before/After + Pass Rate */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2 text-gray-800"><TrendingUp className="text-[#4D7C0F]" size={16} /> Pedagogy Impact</h3>
                <span className="text-xs bg-emerald-50 text-emerald-600 px-3 py-1 rounded-lg font-black">Improved</span>
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={perfData}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: "bold", fill: "#9CA3AF" }} />
                    <Tooltip contentStyle={{ borderRadius: "10px" }} />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                      {perfData.map((_, i) => <Cell key={i} fill={i === 0 ? "#9CA3AF" : "#4D7C0F"} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2 text-gray-800"><Activity className="text-[#4D7C0F]" size={16} /> Pass Velocity</h3>
                <span className="text-lg font-black text-[#4D7C0F]">{faculty.performance?.pass_rate}%</span>
              </div>
              <div className="space-y-4">
                {[
                  { label: "Pass %", val: faculty.performance?.pass_rate ?? 0, color: "bg-emerald-500" },
                  { label: "Fail %", val: faculty.performance?.fail_rate ?? 0, color: "bg-rose-500" },
                  { label: "Attendance Corr.", val: (faculty.performance?.attendance_correlation ?? 0) * 100, color: "bg-blue-500" },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-xs font-black text-gray-400 uppercase mb-1"><span>{item.label}</span><span>{Math.round(item.val)}%</span></div>
                    <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full ${item.color}`} style={{ width: `${Math.min(item.val, 100)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Subject Success Rate */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md">
            <h3 className="text-sm font-black uppercase tracking-widest text-gray-800 mb-5 flex items-center gap-2"><BookOpen size={16} className="text-[#4D7C0F]" /> Subject Success Rate</h3>
            <div className="space-y-4">
              {(faculty.subjects ?? []).map((sub: any, i: number) => (
                <div key={i} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-black text-sm text-gray-700">{sub.name}</p>
                    <div className="flex gap-3 text-xs font-black">
                      <span className="text-emerald-600">Pass: {sub.pass_rate}%</span>
                      <span className="text-rose-500">Fail: {sub.fail_rate}%</span>
                    </div>
                  </div>
                  <div className="flex h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 transition-all" style={{ width: `${sub.pass_rate}%` }} />
                    <div className="bg-rose-400 transition-all" style={{ width: `${sub.fail_rate}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Attendance Impact */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md">
            <h3 className="text-sm font-black uppercase tracking-widest text-gray-800 mb-5 flex items-center gap-2"><Activity size={16} className="text-[#4D7C0F]" /> Attendance Correlation</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={faculty.attendance_data ?? []}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fontWeight: "bold", fill: "#9CA3AF" }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 11, fontWeight: "bold", fill: "#9CA3AF" }} />
                  <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #E5E7EB" }} />
                  <Legend />
                  <Line type="monotone" dataKey="faculty_attendance" stroke="#4D7C0F" strokeWidth={2} dot={{ r: 4 }} name="Faculty %" />
                  <Line type="monotone" dataKey="student_attendance" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} name="Student %" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Feedback Sentiment */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-5 border-b pb-4">
              <div>
                <h2 className="text-base font-black uppercase tracking-widest text-gray-900">Sentiment Analysis</h2>
                <p className="text-xs font-bold text-gray-400 uppercase mt-0.5">Feedback Stream Processor</p>
              </div>
              <div className="bg-[#1F2937] text-white px-5 py-2.5 rounded-xl flex items-center gap-2">
                <MessageSquare size={16} className="text-[#4D7C0F]" />
                <span className="text-sm font-black uppercase">{faculty.feedback_analytics?.total_reviews ?? 0} Reviews</span>
              </div>
            </div>
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 md:col-span-5 h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={sentimentData} innerRadius={55} outerRadius={90} paddingAngle={5} dataKey="value">
                      {sentimentData.map((entry, i) => <Cell key={i} fill={entry.color} stroke="none" />)}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: "10px" }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-3 gap-2 text-center mt-1">
                  {sentimentData.map((s, i) => (
                    <div key={i}>
                      <div className="text-[9px] font-black uppercase text-gray-400">{s.name}</div>
                      <div className="text-xl font-black" style={{ color: s.color }}>{s.value}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-span-12 md:col-span-7 space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">Recent Comments</h3>
                {faculty.feedback_analytics?.recent_comments?.map((c: any, i: number) => (
                  <div key={i} className="bg-gray-50 border border-gray-100 p-4 rounded-xl hover:bg-[#F8FAF5] hover:border-[#4D7C0F]/20 transition-all">
                    <div className="flex items-center gap-2 mb-1">
                      {c.sentiment === "Positive" ? <ThumbsUp size={13} className="text-emerald-500" /> : c.sentiment === "Negative" ? <ThumbsDown size={13} className="text-rose-500" /> : <Star size={13} className="text-amber-500" />}
                      <span className={`text-[9px] font-black uppercase tracking-widest ${c.sentiment === "Positive" ? "text-emerald-500" : c.sentiment === "Negative" ? "text-rose-600" : "text-amber-500"}`}>{c.sentiment}</span>
                      {c.rating && <span className="text-[9px] font-black text-gray-400 ml-auto">★ {Number(c.rating).toFixed(1)}</span>}
                    </div>
                    <p className="text-sm font-medium text-gray-600 italic leading-relaxed">"{c.text || "Teaching methodology appreciated by cohort."}"</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Intervention Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-6 z-[200] backdrop-blur-xl">
          <div className="bg-white p-8 rounded-3xl w-full max-w-2xl shadow-2xl border border-gray-100 relative">
            <div className="absolute top-0 left-0 w-full h-3 bg-red-600 rounded-t-3xl" />
            <h2 className="text-2xl font-black uppercase text-gray-900 mb-2 text-center">Assign Intervention</h2>
            <p className="text-sm text-gray-400 font-bold mb-6 text-center uppercase tracking-widest">Faculty: {faculty.name}</p>
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-3">
                {["Training", "Mentoring"].map(t => (
                  <button key={t} onClick={() => setIntType(t)}
                    className={`py-4 rounded-2xl font-black text-lg uppercase border-2 transition-all ${intType === t ? "bg-red-600 text-white border-red-600" : "bg-white border-gray-200 text-gray-400 hover:border-red-400"}`}>
                    {t}
                  </button>
                ))}
              </div>
              <textarea
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-5 text-base font-bold min-h-[140px] outline-none focus:border-red-400 transition-all"
                placeholder="Describe performance gaps and corrective action..."
                value={description} onChange={e => setDescription(e.target.value)}
              />
              <div className="flex gap-4">
                <button onClick={() => setShowModal(false)} className="flex-1 border-2 border-gray-100 py-3.5 rounded-2xl font-black text-gray-400 uppercase hover:bg-gray-50">Cancel</button>
                <button onClick={handleAssign} className="flex-1 bg-[#1F2937] text-white py-3.5 rounded-2xl font-black uppercase hover:bg-black">Deploy Intervention</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
