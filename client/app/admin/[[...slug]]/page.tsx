"use client"; 
import { useEffect, useState, useMemo } from "react"
import React from "react"
import Link from "next/link"
import { useRouter, useParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { fetchAdminOverview, fetchPredictiveRanks, fetchStudentInsight, searchUsers, deleteUser, getApiUrl } from "@/lib/api-admin";
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { Dialog } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
    Users,
    GraduationCap,
    Target,
    Award,
    AlertTriangle,
    TrendingUp,
    Layers,
    Briefcase,
    Activity,
    BarChart3,
    Zap,
    RefreshCw,
    Search,
    ShieldCheck,
    ChevronRight,
    ArrowUpRight,
    TrendingDown,
    Trash2,
    UserCircle,
    FileText,
    Mail,
    Bell,
    Globe,
    LayoutGrid,
    Loader2,
    Mic,
    ThumbsUp,
    Eye,
    Menu,
    X,
    LogOut,
    Settings,
    Home,
    Search as SearchIcon,
    ChevronDown,
    BookOpen,
    ClipboardList,
    MessageSquare,
    PieChart as PieChartIcon,
    LineChart as LineChartIcon
} from "lucide-react"
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    Radar,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    BarChart,
    Bar
} from "recharts"
import DepartmentalTab from "@/components/DepartmentalTab"
import GlobalDashboard from "@/components/admin/GlobalDashboard"
import DepartmentIntelligence from "@/components/admin/DepartmentIntelligence"
import AdministrativeSearch from "@/components/admin/AdministrativeSearch"
import FacultyAnalyticsTab from "@/components/admin/FacultyAnalyticsTab"
import StudentIntelligenceTab from "@/components/admin/StudentIntelligenceTab"
import SubjectIntelligenceTab from "@/components/admin/SubjectIntelligenceTab"
import SkillIntelligenceTab from "@/components/admin/SkillIntelligenceTab"
import CareerPredictionTab from "@/components/admin/CareerPredictionTab"
import InterventionCentreTab from "@/components/admin/InterventionCentreTab"

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

const COLORS = ['#9D4EDD', '#4361EE', '#00F5D4', '#F15BB5', '#FEE440', '#FF006E'];

const DEPARTMENTS = [
    "CSE", "IT", "ECE", "EEE", "MECH", "AIML", "DS", "CS", "AIDS",
    "MT", "BT", "EIE", "BME", "AGRI"
];

const SIDEBAR_ITEMS = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutGrid, category: 'Main' },
    { id: 'dept-intel', label: 'Department Intelligence', icon: Layers, category: 'Main' },
    { id: 'faculty-anal', label: 'Faculty Analytics', icon: Users, category: 'Main' },
    { id: 'subj-intel', label: 'Subject Intelligence', icon: Target, category: 'Main' },
    { id: 'stud-intel', label: 'Student Intelligence', icon: GraduationCap, category: 'Main' },
    { id: 'high-achievers', label: 'High Achievers', icon: Award, category: 'Performance' },
    { id: 'acad-intel', label: 'Academic Intelligence', icon: TrendingUp, category: 'Performance' },
    { id: 'place-intel', label: 'Placement Intelligence', icon: Briefcase, category: 'Career' },
    { id: 'skill-intel', label: 'Skill Intelligence', icon: Zap, category: 'Career' },
    { id: 'career-pred', label: 'Career Prediction', icon: Globe, category: 'Career' },
    { id: 'interv-center', label: 'Intervention Center', icon: ShieldCheck, category: 'Action' },
    { id: 'ai-chat', label: 'AI Chat Assistant', icon: Mic, category: 'Action' },
    { id: 'feedback-anal', label: 'Feedback Analytics', icon: ThumbsUp, category: 'Analysis' },
    { id: 'weekly-reports', label: 'Weekly Reports', icon: FileText, category: 'Analysis' },
    { id: 'attend-intel', label: 'Attendance Intelligence', icon: Activity, category: 'Operations' },
    { id: 'course-mgmt', label: 'Course Management', icon: BookOpen, category: 'Operations' },
    { id: 'test-assessment', label: 'Test & Assessment', icon: ClipboardList, category: 'Operations' },
    { id: 'ai-alerts', label: 'AI Alerts', icon: Bell, category: 'System' },
    { id: 'alumni-intel', label: 'Alumni Intelligence', icon: Users, category: 'System' },
    { id: 'industry-trends', label: 'Industry Trends', icon: TrendingUp, category: 'Market' },
    { id: 'learning-path', label: 'Learning Path', icon: GraduationCap, category: 'Market' },
    { id: 'security-logs', label: 'Security & Logs', icon: ShieldCheck, category: 'System' },
    { id: 'separator', label: '', icon: null, category: 'Tabs' },
    { id: 'global', label: 'Institutional (Tab)', icon: Home, category: 'Tabs' },
    { id: 'dept', label: 'Departmental (Tab)', icon: Layers, category: 'Tabs' },
    { id: 'predictive', label: 'Predictive (Tab)', icon: Target, category: 'Tabs' },
    { id: 'users', label: 'Directory (Tab)', icon: Users, category: 'Tabs' },
];

// --- Helper Components for Interactivity ---

function InterventionModal({ isOpen, onClose, cluster }: { isOpen: boolean, onClose: () => void, cluster: any }) {
    if (!cluster) return null;
    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            title={`Intervention Strategy: ${cluster.name}`}
            description="Tailored clinical and academic steps recommended by AI for this segment."
        >
            <div className="space-y-6 py-4">
                <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 rounded-xl bg-olive-50 border border-olive-200">
                        <p className="text-xs font-bold text-olive-500 uppercase tracking-widest mb-1">Target Count</p>
                        <p className="text-2xl font-bold text-olive-900">{cluster.count} Students</p>
                    </div>
                    <div className="p-6 rounded-xl bg-rose-50 border border-rose-200">
                        <p className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-1">Priority Level</p>
                        <p className="text-2xl font-bold text-rose-600">Critical</p>
                    </div>
                </div>

                <div className="space-y-3">
                    <h4 className="font-bold text-olive-600 flex items-center gap-3 uppercase text-sm tracking-widest">
                        <div className="h-2 w-2 shrink-0 rounded-full bg-olive-600" />
                        AI Recommended Actions
                    </h4>
                    <ul className="space-y-2">
                        {[
                            "Mandatory 1-on-1 performance review with Department HOD.",
                            "Enrolment in the 'Back-on-Track' Peer Mentoring program.",
                            "Bi-weekly counseling sessions to address academic stress levels.",
                            "Customized learning pathway with reduced extracurricular load."
                        ].map((task, i) => (
                            <li key={i} className="flex items-start gap-3 p-4 bg-olive-50 text-sm font-medium text-olive-800 border border-olive-200 rounded-lg">
                                <ShieldCheck className="h-4 w-4 text-olive-600 shrink-0 mt-0.5" />
                                {task}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="space-y-4">
                    <h4 className="font-bold text-rose-600 flex items-center gap-32 uppercase text-lg tracking-widest">
                        <div className="h-3 w-3 shrink-0 rounded-full bg-rose-600 shadow-sm" />
                        Primary Impacted Students
                    </h4>
                    <div className="grid grid-cols-2 gap-32 text-base font-bold uppercase text-olive-600">
                        {["Roll #737622CSE101", "Roll #737622CSE142", "Roll #737622CSE189", "Roll #737622CSE204"].map(roll => (
                            <div key={roll} className="px-4 py-3 rounded-xl bg-white border border-olive-200 flex items-center justify-between hover:bg-olive-50 transition-colors cursor-pointer shadow-sm">
                                <span>{roll}</span>
                                <ChevronRight className="h-4 w-4 shrink-0 text-olive-400 shrink-0" />
                            </div>
                        ))}
                    </div>
                </div>

                <Button className="w-full bg-olive-600 text-white rounded-xl h-14 text-base uppercase tracking-widest font-bold shadow-[0_0_20px_rgba(85,107,47,0.3)] hover:bg-olive-700 transition-all mt-4 border-none" onClick={onClose}>
                    Assign Mentors & Notify Students
                </Button>
            </div>
        </Dialog>
    );
}

function GlobalActionPlanModal({ isOpen, onClose, data }: { isOpen: boolean, onClose: () => void, data: any }) {
    if (!data || !data.action_plan) return null;
    const plan = data.action_plan;

    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            title={`Institutional Action Plan`}
            description="Global strategic roadmap generated by AI based on institutional performance mapping."
            className="max-w-none"
        >
            <div className="space-y-6 py-4">
                <div className="bg-white p-6 border border-olive-200 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                        <ShieldCheck className="h-20 w-20 text-olive-600" />
                    </div>
                    <div className="relative z-10">
                        <p className="text-xs font-bold uppercase tracking-widest text-olive-600 mb-2">Executive Summary</p>
                        <h3 className="text-2xl font-bold leading-tight uppercase font-sans text-olive-900">{plan.executive_summary}</h3>
                    </div>
                    <div className="text-right relative z-10">
                        <p className="text-xs font-bold uppercase tracking-widest text-olive-500 mb-1">Efficiency Index</p>
                        <p className="text-4xl font-bold text-emerald-600">{plan.roi_efficiency}</p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h4 className="font-bold text-olive-900 uppercase text-xs tracking-widest flex items-center gap-3">
                            <Activity className="h-4 w-4 text-olive-600" /> Core Strategies
                        </h4>
                        <div className="space-y-2">
                            {plan.strategies.map((item: any, i: number) => (
                                <div key={i} className="p-4 rounded-lg border border-olive-200 bg-olive-50 transition-colors">
                                    <p className="font-bold text-olive-900 text-sm mb-1">{item.label}</p>
                                    <p className="text-xs text-olive-700 font-medium leading-relaxed">{item.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-olive-900 uppercase text-xs tracking-widest flex items-center gap-3">
                            <Layers className="h-4 w-4 text-emerald-600" /> Resource Mapping
                        </h4>
                        <div className="p-4 bg-olive-50 rounded-lg border border-olive-200 flex items-center justify-between group">
                            <div>
                                <p className="text-sm font-bold text-olive-700">{plan.resource_label}</p>
                                <p className="text-[10px] font-bold text-olive-600 uppercase tracking-widest mt-1">Budget Impact</p>
                            </div>
                            <p className="text-2xl font-bold text-emerald-600">{plan.resource_value}</p>
                        </div>

                        <div className="space-y-3 mt-4">
                            <h5 className="text-xs font-bold text-olive-700 uppercase tracking-widest mb-1">Execution Roadmap</h5>
                            {plan.roadmap.map((step: any, i: number) => (
                                <div key={i} className="flex gap-4 items-center">
                                    <div className="h-8 w-8 rounded-lg border border-olive-200 bg-olive-100 flex items-center justify-center text-xs font-bold text-olive-700 shrink-0">
                                        {i + 1}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-olive-800 uppercase leading-none">{step.title}</p>
                                        <p className="text-xs font-medium text-olive-700 mt-0.5">{step.detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="pt-4 space-y-4">
                            <div className="flex items-start gap-3 p-4 border border-dashed border-olive-200 rounded-lg text-xs font-bold text-olive-500 leading-relaxed italic uppercase bg-olive-50">
                                <Zap className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                                "{plan.insight_quote}"
                            </div>
                            <Button className="w-full bg-olive-600 hover:bg-olive-700 h-12 rounded-lg font-bold text-white shadow-md border-none uppercase tracking-widest text-xs transition-all">
                                Finalize & Disseminate Plan
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </Dialog>
    );
}


function AddStudentModal({ isOpen, onClose, onSuccess }: { isOpen: boolean, onClose: () => void, onSuccess: () => void }) {
    const [formData, setFormData] = useState({
        full_name: "", personal_email: "",
        department: "CSE", year: 1, dob: "", blood_group: "O+",
        parent_phone: "", personal_phone: "", previous_school: "", current_cgpa: 0.0
    });
    const batch = { 1: "25", 2: "24", 3: "23", 4: "22" }[formData.year as 1 | 2 | 3 | 4] || "25";
    const firstName = formData.full_name.trim().split(' ')[0].toLowerCase() || "name";
    const previewEmail = `${firstName}.${formData.department.toLowerCase()}${batch}@gmail.com`;
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
            const url = `http://${hostname}:8000/admin/students`;
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                alert("Student Enrolled! AI Career Compass & Analytics have been generated.");
                onSuccess();
                onClose();
            } else {
                alert("Failed to enroll student.");
            }
        } catch (err) { console.error(err); alert("Error enrolling student"); }
        finally { setLoading(false); }
    };

    if (!isOpen) return null;
    return (
        <Dialog isOpen={isOpen} onClose={onClose} title="Enroll New Student" description="Create student profile and auto-generate AI analytics.">
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[12px] font-bold text-olive-700 uppercase tracking-widest mb-1">Full Name</label>
                        <input required className="w-full h-10 p-3 rounded-lg bg-white border border-olive-300 font-bold text-olive-900 outline-none focus:border-sage-500 transition-all placeholder:text-olive-300 text-sm"
                            value={formData.full_name} onChange={e => setFormData({ ...formData, full_name: e.target.value })} placeholder="e.g. Kharizma A" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[12px] font-bold text-olive-700 uppercase tracking-widest mb-1">Email</label>
                        <input required type="email" className="w-full h-10 p-3 rounded-lg bg-white border border-olive-300 font-bold text-olive-900 outline-none focus:border-sage-500 transition-all placeholder:text-olive-300 text-sm"
                            value={formData.personal_email} onChange={e => setFormData({ ...formData, personal_email: e.target.value })} placeholder="student@example.com" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[12px] font-bold text-olive-700 uppercase tracking-widest mb-1">Department</label>
                        <select className="w-full h-10 px-3 rounded-lg bg-white border border-olive-300 font-bold text-olive-900 outline-none focus:border-sage-500 transition-all text-sm"
                            value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })}>
                            {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>
                    <div className="space-y-1">
                        <label className="text-[12px] font-bold text-olive-700 uppercase tracking-widest mb-1">Year</label>
                        <select className="w-full h-10 px-3 rounded-lg bg-white border border-olive-300 font-bold text-olive-900 outline-none focus:border-sage-500 transition-all text-sm"
                            value={formData.year} onChange={e => setFormData({ ...formData, year: parseInt(e.target.value) })}>
                            {[1, 2, 3, 4].map(y => <option key={y} value={y}>Year {y}</option>)}
                        </select>
                    </div>
                </div>
                <div className="p-4 bg-olive-50 rounded-xl flex items-center justify-between border border-olive-100">
                    <div className="flex items-center gap-4">
                        <div className="h-8 w-8 bg-white rounded-lg flex items-center justify-center border border-olive-100 shadow-sm">
                            <Mail className="h-4 w-4 text-olive-600" />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-olive-500 uppercase tracking-widest">Auto-Generated Email</p>
                            <p className="text-sm font-bold text-olive-900 tracking-tight">{previewEmail}</p>
                        </div>
                    </div>
                </div>
                <Button disabled={loading} type="submit" className="w-full bg-olive-600 hover:bg-olive-700 text-white h-12 rounded-lg font-bold shadow-md flex items-center justify-center uppercase tracking-widest transition-all border-none text-xs">
                    {loading ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Zap className="h-4 w-4 text-white mr-2" />}
                    {loading ? "COMMITTING..." : "COMMIT ENROLLMENT"}
                </Button>
            </form>
        </Dialog>
    );
}

function AddStaffModal({ isOpen, onClose, onSuccess }: { isOpen: boolean, onClose: () => void, onSuccess: () => void }) {
    const [formData, setFormData] = useState({
        full_name: "", personal_email: "",
        staff_id: "", department: "CSE", designation: "Assistant Professor",
        personal_phone: "", primary_skill: "", education: ""
    });
    const firstName = formData.full_name.trim().split(' ')[0].toLowerCase() || "faculty";
    const previewEmail = `${firstName}${formData.department.toLowerCase()}###@gmail.com`.toLowerCase();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
            const url = `http://${hostname}:8000/admin/staff`;
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                alert("Staff Member Added Successfully!");
                onSuccess();
                onClose();
            } else { alert("Failed to add staff."); }
        } catch (err) { console.error(err); alert("Error adding staff"); }
        finally { setLoading(false); }
    };

    if (!isOpen) return null;
    return (
        <Dialog isOpen={isOpen} onClose={onClose} title="Add Faculty Member" description="Register new staff and assign department roles.">
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-28">
                    <div className="space-y-2">
                        <label className="text-[16px] font-bold text-olive-700 uppercase tracking-widest mb-1">Full Name</label>
                        <input required className="w-full h-14 p-14 rounded-xl bg-white border border-olive-300 font-bold text-olive-900 outline-none focus:border-olive-500 transition-all placeholder:text-gray-400"
                            value={formData.full_name} onChange={e => setFormData({ ...formData, full_name: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[16px] font-bold text-olive-700 uppercase tracking-widest mb-1">Email</label>
                        <input required type="email" className="w-full h-14 p-14 rounded-xl bg-white border border-olive-300 font-bold text-olive-900 outline-none focus:border-olive-500 transition-all placeholder:text-gray-400"
                            value={formData.personal_email} onChange={e => setFormData({ ...formData, personal_email: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[16px] font-bold text-olive-700 uppercase tracking-widest mb-1">Staff ID (Optional)</label>
                        <input className="w-full h-14 p-14 rounded-xl bg-white border border-olive-300 font-bold text-olive-900 outline-none focus:border-olive-500 transition-all placeholder:text-gray-400" placeholder="Auto-generated if empty"
                            value={formData.staff_id} onChange={e => setFormData({ ...formData, staff_id: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[16px] font-bold text-olive-700 uppercase tracking-widest mb-1">Department</label>
                        <select className="w-full h-14 p-14 rounded-xl bg-white border border-olive-300 font-bold text-olive-900 outline-none focus:border-olive-500 transition-all"
                            value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })}>
                            {DEPARTMENTS.map(d => <option key={d} value={d} className="bg-white text-olive-900">{d}</option>)}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[16px] font-bold text-olive-700 uppercase tracking-widest mb-1">Designation</label>
                        <input className="w-full h-14 p-14 rounded-xl bg-white border border-olive-300 font-bold text-olive-900 outline-none focus:border-olive-500 transition-all placeholder:text-gray-400" value={formData.designation} onChange={e => setFormData({ ...formData, designation: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[16px] font-bold text-olive-700 uppercase tracking-widest mb-1">Primary Skill</label>
                        <input className="w-full h-14 p-14 rounded-xl bg-white border border-olive-300 font-bold text-olive-900 outline-none focus:border-olive-500 transition-all placeholder:text-gray-400" value={formData.primary_skill} onChange={e => setFormData({ ...formData, primary_skill: e.target.value })} />
                    </div>
                </div>
                <div className="p-14 bg-olive-50 rounded-2xl flex items-center justify-between border border-olive-200">
                    <div className="flex items-center gap-40">
                        <div className="h-20 w-20 shrink-0 bg-white rounded-lg flex items-center justify-center border border-olive-100 shadow-sm">
                            <Mail className="h-10 w-10 shrink-0 text-olive-600" />
                        </div>
                        <div>
                            <p className="text-[16px] font-bold text-olive-500 uppercase tracking-widest">Institutional Email Preview</p>
                            <p className="text-lg font-bold text-olive-900 tracking-tight">{previewEmail}</p>
                        </div>
                    </div>
                </div>
                <Button disabled={loading} type="submit" className="w-full bg-olive-600 hover:bg-olive-700 text-white h-14 rounded-xl font-bold shadow-lg uppercase tracking-widest transition-all border-none">
                    {loading ? <RefreshCw className="h-8 w-8 shrink-0 animate-spin mr-2" /> : <ShieldCheck className="h-8 w-8 shrink-0 text-white mr-2" />}
                    {loading ? "Registering..." : "Register Faculty Node"}
                </Button>
            </form>
        </Dialog>
    );
}

function StudentPredictionInsightPanel({ isOpen, onClose, data, loading }: { isOpen: boolean, onClose: () => void, data: any, loading: boolean }) {
    if (!isOpen) return null;

    return (
        <Dialog 
            isOpen={isOpen} 
            onClose={onClose} 
            title={loading ? "Analyzing Student DNA..." : `Prediction Insight: ${data?.student_name}`}
            description="Advanced cognitive mapping and performance trajectory forecast."
            className="max-w-none"
        >
            {loading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-40">
                    <Loader2 className="h-24 w-24 shrink-0 animate-spin text-indigo-500" />
                    <p className="text-lg font-bold text-slate-400 uppercase tracking-widest">Processing neural patterns...</p>
                </div>
            ) : data && (
                <div className="space-y-8 py-4">
                    <div className="flex flex-row flex-nowrap overflow-x-auto gap-8 custom-scrollbar w-full items-stretch pb-10">
                        {/* 1. Performance Trend Line Graph */}
                        <Card className="bg-white border-olive-100 p-8 min-w-[500px] flex flex-col shadow-md rounded-2xl">
                            <h4 className="text-base font-bold text-olive-700 uppercase tracking-widest mb-6 flex items-center gap-3">
                                <TrendingUp className="h-4 w-4 shrink-0 text-olive-600" /> Performance Trajectory
                            </h4>
                            <div className="h-[250px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={data.performance_trend}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="semester" />
                                        <YAxis domain={[0, 10]} />
                                        <Tooltip 
                                            contentStyle={{ backgroundColor: 'white', border: '1px solid #E5E7EB', borderRadius: '12px' }}
                                        />
                                        <Line 
                                            type="monotone" 
                                            dataKey="cgpa" 
                                            stroke="#6B8E23" 
                                            strokeWidth={8} 
                                            dot={{ fill: '#6B8E23', strokeWidth: 4, r: 8 }}
                                            activeDot={{ r: 12, strokeWidth: 0 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>

                        {/* 2. Subject Strength Radar Chart */}
                        <Card className="bg-white border-olive-100 p-8 min-w-[500px] flex flex-col shadow-md rounded-2xl">
                            <h4 className="text-base font-bold text-olive-700 uppercase tracking-widest mb-6 flex items-center gap-3">
                                <Target className="h-4 w-4 shrink-0 text-emerald-600" /> Subject Intelligence
                            </h4>
                            <div className="h-[250px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data.subject_skills}>
                                        <PolarGrid stroke="rgba(0,0,0,0.05)" />
                                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#4B5563', fontSize: 10 }} />
                                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                                        <Radar name="Score" dataKey="score" stroke="#4D7C0F" fill="#6B8E23" fillOpacity={0.5} />
                                        <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #E5E7EB', borderRadius: '12px' }} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>

                        {/* 3. Academic Activity Bar Chart */}
                        <Card className="bg-white border-olive-100 p-8 min-w-[500px] flex flex-col shadow-md rounded-2xl">
                            <h4 className="text-base font-bold text-olive-700 uppercase tracking-widest mb-6 flex items-center gap-3">
                                <Activity className="h-4 w-4 shrink-0 text-indigo-600" /> Study Behavior Analytics
                            </h4>
                            <div className="h-[250px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={data.academic_activities}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="category" />
                                        <YAxis domain={[0, 100]} tick={{ fill: '#4B5563', fontSize: 10 }} />
                                        <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #E5E7EB', borderRadius: '12px' }} />
                                        <Bar dataKey="score" fill="#6B8E23" radius={[6, 6, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>

                        {/* 4. Rank Probability Gauge Chart (Simulated with Pie) */}
                        <Card className="bg-white border-olive-100 p-8 flex flex-col items-center justify-center min-w-[500px] shadow-md rounded-2xl">
                            <h4 className="text-base font-bold text-olive-700 uppercase tracking-widest mb-2 flex items-center gap-3 self-start">
                                <Award className="h-4 w-4 shrink-0 text-amber-600" /> Rank Retention Probability
                            </h4>
                            <div className="relative h-[250px] w-full flex items-center justify-center">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={[
                                                { name: 'Probability', value: data.rank_probability },
                                                { name: 'Remaining', value: 100 - data.rank_probability }
                                            ]}
                                            startAngle={180}
                                            endAngle={0}
                                            innerRadius="70%"
                                            outerRadius="100%"
                                            cy="85%"
                                            paddingAngle={0}
                                            dataKey="value"
                                            stroke="none"
                                        >
                                            <Cell fill="#6B8E23" />
                                            <Cell fill="#E5E7EB" />
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center pt-24 text-center">
                                    <span className="text-6xl font-black text-olive-900">{data.rank_probability}%</span>
                                    <span className="text-[16px] font-bold uppercase text-olive-400 tracking-normal">Confidence Score</span>
                                </div>
                            </div>
                            <p className="text-[17px] text-olive-600 text-center px-4 mt-2 font-medium">
                                Student has a <span className="text-olive-700 font-bold">{data.rank_probability}%</span> chance of maintaining or improving their current department rank.
                            </p>
                        </Card>
                    </div>
                </div>
            )}
        </Dialog>
    );
}

export default function AdminDashboard() {
    const router = useRouter();
    const params = useParams();
    const slug = params?.slug as string[] | undefined;
    const currentDept = slug?.[0] === 'department' ? slug[1] : null;

    const [data, setData] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState(
        currentDept ? 'dept-intel' : 
        slug?.[0] === 'faculty-anal' ? 'faculty-anal' : 
        slug?.[0] === 'stud-intel' ? 'stud-intel' : 
        slug?.[0] === 'subj-intel' ? 'subj-intel' : 
        slug?.[0] === 'intervention-center' ? 'interv-center' :
        'global'
    );
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [activeSidebarItem, setActiveSidebarItem] = useState(
        currentDept ? 'dept-intel' : 
        slug?.[0] === 'faculty-anal' ? 'faculty-anal' : 
        slug?.[0] === 'stud-intel' ? 'stud-intel' : 
        slug?.[0] === 'subj-intel' ? 'subj-intel' : 
        slug?.[0] === 'intervention-center' ? 'interv-center' :
        'overview'
    );
    const [selectedCluster, setSelectedCluster] = useState<any>(null);
    const [isInterventionOpen, setIsInterventionOpen] = useState(false);
    const [isActionPlanOpen, setIsActionPlanOpen] = useState(false);
    // --- User Directory State ---
    const [userType, setUserType] = useState<'student' | 'staff'>('student')
    const [searchQuery, setSearchQuery] = useState('')
    const [searchResults, setSearchResults] = useState<any[]>([])
    const [isSearching, setIsSearching] = useState(false)
    const [isAddStudentOpen, setIsAddStudentOpen] = useState(false)
    const [isAddStaffOpen, setIsAddStaffOpen] = useState(false)

    // --- Targeted Assessment State (Departmental) ---
    const [assessmentDeptFilter, setAssessmentDeptFilter] = useState('ALL');
    const [assessmentYearFilter, setAssessmentYearFilter] = useState('ALL');
    const [assessmentRiskFilter, setAssessmentRiskFilter] = useState('ALL'); // 'ALL' or 'AT_RISK'
    const [selectedAssessmentStudents, setSelectedAssessmentStudents] = useState<string[]>([]);
    const [isAssessmentModalOpen, setIsAssessmentModalOpen] = useState(false);
    const [selectedMockTest, setSelectedMockTest] = useState('');
    const [assessmentStudents, setAssessmentStudents] = useState<any[]>([]);
    const [isAssessmentLoading, setIsAssessmentLoading] = useState(false);
    const [isInsightLoading, setIsInsightLoading] = useState(false);

    const [predictiveRanks, setPredictiveRanks] = useState<any[]>([]);
    const [isGeneratingRanks, setIsGeneratingRanks] = useState(false);
    const [selectedStudentPrediction, setSelectedStudentPrediction] = useState<any>(null);
    const [isPredictionInsightOpen, setIsPredictionInsightOpen] = useState(false);

    const [predictiveYearFilter, setPredictiveYearFilter] = useState('ALL');
    const [predictiveDeptFilter, setPredictiveDeptFilter] = useState('ALL');

    const fetchPredictiveRanksData = async () => {
        setIsGeneratingRanks(true);
        try {
            const data = await fetchPredictiveRanks(predictiveYearFilter, predictiveDeptFilter);
            setPredictiveRanks(data);
        } catch (err) {
            setError("Institutional Intelligence Node Disconnected. Ensure API service is operational on port 8000.");
        } finally {
            setIsGeneratingRanks(false);
        }
    };

    const fetchStudentInsightData = async (studentId: string) => {
        setIsInsightLoading(true);
        setIsPredictionInsightOpen(true);
        try {
            const data = await fetchStudentInsight(studentId);
            setSelectedStudentPrediction(data);
        } catch (error) {
            console.error("Failed to fetch student insight", error);
        } finally {
            setIsInsightLoading(false);
        }
    };

    useEffect(() => {
        const fetchAssessmentStudents = async () => {
            setIsAssessmentLoading(true);
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    console.warn("No auth token found, redirecting to login.");
                    setError('Authentication required. Please login again.');
                    router.push('/login');
                    return;
                }

                let path = `/admin/students?risk_level=${assessmentRiskFilter}`;
                if (assessmentDeptFilter !== 'ALL') path += `&department=${assessmentDeptFilter}`;
                if (assessmentYearFilter !== 'ALL') path += `&year=${assessmentYearFilter.replace('Year ', '')}`;

                const url = getApiUrl(path);

                const res = await fetch(url, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });

                if (!res.ok) {
                    if (res.status === 401 || res.status === 403) {
                        localStorage.removeItem('token');
                        router.push('/login');
                        return;
                    }
                    const text = await res.text();
                    const message = `Assessment student fetch failed: ${res.status} ${res.statusText}. ${text}`;
                    console.error(message);
                    setError(message);
                    setAssessmentStudents([]);
                    return;
                }

                const data = await res.json();
                setAssessmentStudents(data);
            } catch (error) {
                console.error("Failed to fetch assessment students", error);
                setError(`Failed to fetch assessment students: ${error}`);
                setAssessmentStudents([]);
            } finally {
                setIsAssessmentLoading(false);
            }
        };

        if (activeTab === 'dept' || activeTab === 'global') {
            const token = localStorage.getItem('token');
            if (!token) {
                console.warn("No auth token found, redirecting to login.");
                setError('Authentication required. Please login again.');
                router.push('/login');
                return;
            }
            // Temporarily use local fetch for students until we decide to cache this too if needed.
            // Actually, let's keep it as is or move to a helper. 
            // For now, I'll fix the getApiUrl error by using the one from api-admin or restoring it locally.
            // But I removed getApiUrl from this file.
            // Let's use getApiUrl from api-admin if available.
        }
    }, [assessmentDeptFilter, assessmentYearFilter, assessmentRiskFilter, activeTab]);

    const handleSelectAllAssessment = () => {
        if (selectedAssessmentStudents.length === assessmentStudents.length) {
            setSelectedAssessmentStudents([]);
        } else {
            setSelectedAssessmentStudents(assessmentStudents.map((s: any) => s.id));
        }
    };

    const handleAssignAssessments = async () => {
        if (!selectedMockTest || selectedAssessmentStudents.length === 0) return;

        try {
            const token = localStorage.getItem('token');
            const url = getApiUrl('/admin/remedial-assessments');
            const res = await fetch(url, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    subject: selectedMockTest,
                    student_ids: selectedAssessmentStudents
                })
            });

            if (res.ok) {
                alert(`Successfully dispatched ${selectedMockTest} assessment to ${selectedAssessmentStudents.length} students.`);
                setSelectedAssessmentStudents([]);
                setSelectedMockTest('');
            } else {
                alert("Failed to assign assessments.");
            }
        } catch (error) {
            console.error("Assignment failed", error);
            alert("An error occurred while assigning assessments.");
        }
    };

    // Search Logic
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (activeTab === 'users') {
                performSearch()
            }
        }, 500)

        return () => clearTimeout(delayDebounceFn)
    }, [searchQuery, userType, activeTab])

    const performSearch = async () => {
        setIsSearching(true)
        try {
            const data = await searchUsers(userType, searchQuery);
            setSearchResults(Array.isArray(data) ? data : [])
        } catch (error) {
            console.error("Search failed", error)
            setSearchResults([])
        } finally {
            setIsSearching(false)
        }
    }

    const handleDeleteUser = async (id: string) => {
        if (!confirm("Are you sure you want to delete this user? This action cannot be undone.")) return

        try {
            const success = await deleteUser(userType, id);
            if (success) {
                performSearch()
                alert(`${userType === 'student' ? 'Student' : 'Staff'} deleted successfully`)
            } else {
                alert("Failed to delete user")
            }
        } catch (error) {
            console.error("Delete failed", error)
        }
    }

    useEffect(() => {
        const fetchOverviewData = async () => {
            if (data) return; // Don't re-fetch if we already have it
            const token = localStorage.getItem('token')
            if (!token) {
                router.push('/login')
                return
            }
            try {
                setLoading(true);
                const overviewData = await fetchAdminOverview();
                if (overviewData.error) {
                    if (overviewData.error === "Unauthorized") {
                        localStorage.removeItem('token')
                        router.push('/login')
                    } else {
                        setError(overviewData.error)
                    }
                    return
                }
                setData(overviewData)
            } catch (error: any) {
                console.error("Failed to fetch dashboard overview", error)
                if (error.message.includes("401") || error.message.includes("403")) {
                    localStorage.removeItem('token')
                    router.push('/login')
                } else {
                    setError(error.message || "Network error")
                }
            } finally {
                setLoading(false)
            }
        }
        fetchOverviewData()
    }, [router, data])

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-white">
                <div className="flex flex-col items-center gap-6">
                    <Loader2 className="h-10 w-10 animate-spin text-black" />
                    <p className="text-xs font-bold tracking-widest uppercase">Initializing Engine...</p>
                </div>
            </div>
        )
    }

    if (error) return <div className="flex h-screen flex-col items-center justify-center space-y-4"><p className="text-3xl font-bold text-rose-500">Failed to load institutional data</p><p className="text-lg text-zinc-500">{error}</p></div>;
    if (!data) return <div className="p-20 text-center">Failed to load institutional data.</div>;

    return (
        <div className="flex w-full min-h-screen bg-[#FAFAF5] text-[#1A1C12] selection:bg-olive-500/30 font-sans">
            {/* Sidebar Navigation */}
            <aside 
                className="fixed inset-y-0 left-0 z-[150] w-64 bg-white border-r border-slate-200 flex flex-col overflow-hidden shadow-sm"
            >
                {/* Logo Section */}
                <div className="p-3 border-b border-slate-50 flex items-center gap-2 bg-white">
                    <div className="h-7 w-7 rounded-lg bg-olive-600 flex items-center justify-center text-white shadow-sm ring-4 ring-olive-50 shrink-0">
                        <ShieldCheck className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                        <h2 className="text-[12px] font-black text-slate-900 tracking-tighter leading-none uppercase truncate">COMMAND CENTER</h2>
                        <p className="text-[8px] font-bold text-olive-600 uppercase tracking-widest mt-0.5 truncate">Core Operational Hub</p>
                    </div>
                </div>

                {/* Navigation Items */}
                <div className="flex-1 overflow-y-auto custom-scrollbar py-4 px-3 space-y-0.5">
                    {SIDEBAR_ITEMS.map((item, idx) => {
                        if (item.id === 'separator') {
                            return <div key={idx} className="h-px bg-slate-100 my-3 mx-2 rounded-full" />;
                        }
                        
                        const Icon = item.icon!;
                        const isActive = activeSidebarItem === item.id || (item.category === 'Tabs' && activeTab === item.id);
                        
                        return (
                            <button
                                key={item.id}
                                onClick={() => {
                                    if (item.category === 'Tabs') {
                                        setActiveTab(item.id as any);
                                    } else {
                                        setActiveSidebarItem(item.id);
                                        if (item.id === 'overview') {
                                            setActiveTab('global');
                                            router.push('/admin');
                                        } else if (item.id === 'dept-intel') {
                                            setActiveTab('dept-intel');
                                            router.push('/admin/department/CSE');
                                        } else if (item.id === 'faculty-anal') {
                                            setActiveTab('faculty-anal');
                                            router.push('/admin/faculty-anal');
                                        } else if (item.id === 'stud-intel') {
                                            setActiveTab('stud-intel');
                                            router.push('/admin/stud-intel');
                                        } else if (item.id === 'subj-intel') {
                                            setActiveTab('subj-intel');
                                            router.push('/admin/subj-intel');
                                        } else if (item.id === 'high-achievers') {
                                            router.push('/admin/high-achievers');
                                        } else if (item.id === 'acad-intel') {
                                            router.push('/admin/academic-intelligence');
                                        } else if (item.id === 'place-intel') {
                                            router.push('/admin/placement');
                                        } else if (item.id === 'skill-intel') {
                                            setActiveTab('skill-intel');
                                            router.push('/admin/skill-intel');
                                        } else if (item.id === 'career-pred') {
                                            setActiveTab('career-pred');
                                            router.push('/admin/career-prediction');
                                        } else if (item.id === 'interv-center') {
                                            setActiveTab('interv-center');
                                            router.push('/admin/intervention-center');
                                        }
                                    }
                                    if (window.innerWidth < 1024) setIsSidebarOpen(false);
                                }}
                                className={cn(
                                    "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[9px] font-black transition-all group relative border border-transparent",
                                    isActive 
                                        ? "bg-olive-600 text-white shadow-md border-olive-500" 
                                        : "text-slate-500 hover:text-olive-700 hover:bg-olive-50/50 hover:border-olive-100"
                                )}
                            >
                                <Icon className={cn("h-4 w-4 shrink-0 transition-transform", isActive ? "scale-110" : "group-hover:scale-110")} />
                                <span className="tracking-widest uppercase flex-1 text-left whitespace-normal leading-tight">
                                    {item.label}
                                </span>
                                {isActive && (
                                    <div className="absolute right-2 h-1.5 w-1.5 rounded-full bg-white shadow-sm" />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Profile Section */}
                <div className="p-3 border-t border-slate-100 bg-slate-50/30 mt-auto">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="h-8 w-8 shrink-0 rounded-lg bg-slate-800 flex items-center justify-center text-white shadow-sm ring-4 ring-slate-100">
                            <UserCircle className="h-5 w-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[11px] font-black text-slate-900 truncate tracking-tight">Administrator</p>
                            <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Master Node #1</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => {
                            localStorage.removeItem('token');
                            router.push('/');
                        }}
                        className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-[10px] font-black uppercase tracking-widest border border-rose-100 transition-all shadow-sm"
                    >
                        <LogOut className="h-3 w-3" />
                        Terminate
                    </button>
                </div>
            </aside>

            {/* Sidebar Backdrop Mobile */}
            {/* Main Content Area */}
            <main className={cn(
                "flex-1 flex flex-col min-w-0 transition-all duration-500",
                "ml-64"
            )}>
                {/* Header Section */}
                <header className="sticky top-0 z-[100] h-16 border-b border-olive-100 bg-white/80 backdrop-blur-2xl px-6 flex items-center shrink-0 shadow-sm">
                    <div className="flex h-full w-full items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-xl bg-olive-50 flex items-center justify-center text-olive-600 border border-olive-100">
                                    <Activity className="h-5 w-5" />
                                </div>
                                <div>
                                    <h1 className="text-xl font-black text-olive-900 leading-none">Command Center</h1>
                                    <p className="text-[10px] font-black text-olive-400 uppercase tracking-widest mt-1">Core Operational Hub</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <div className="hidden md:flex items-center gap-3 px-3 py-2 rounded-2xl bg-olive-50 border-2 border-olive-100">
                                {['ALL', 'STABLE', 'RISK'].map(status => (
                                    <button key={status} className={cn(
                                        "px-6 py-2 text-xs font-black uppercase tracking-widest rounded-xl transition-all",
                                        status === 'ALL' ? "bg-olive-600 text-white shadow-xl shadow-olive-900/10" : "text-olive-400 hover:text-olive-600"
                                    )}>{status}</button>
                                ))}
                            </div>

                            <div className="h-12 w-px bg-olive-100 hidden sm:block mx-2" />

                            <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl border-2 border-olive-100 shadow-sm">
                                <SearchIcon className="h-5 w-5 shrink-0 text-olive-400" />
                                <input 
                                    type="text" 
                                    placeholder="Search nodes..." 
                                    className="bg-transparent border-none outline-none text-base font-black text-olive-900 placeholder:text-olive-200 w-48 xl:w-72"
                                />
                            </div>

                            <div className="relative">
                                <button className="h-14 w-14 shrink-0 rounded-2xl bg-white border-2 border-olive-100 flex items-center justify-center text-olive-400 hover:text-olive-600 hover:border-olive-300 transition-all shadow-sm">
                                    <Bell className="h-7 w-7 shrink-0" />
                                    <span className="absolute top-3 right-3 h-4 w-4 rounded-full bg-rose-500 border-4 border-white shadow-lg" />
                                </button>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="flex-1 w-full bg-[#FAFAF5] p-8 space-y-8">
                    {/* Top Module Tabs Navigation */}
                    <div className="sticky top-0 z-[90] w-full flex items-center justify-center px-6 py-3 border-b border-olive-100 bg-white/90 backdrop-blur-xl shadow-sm rounded-b-2xl">
                        <div className="flex items-center gap-2 flex-wrap justify-center">
                            {[
                                { id: 'global', label: 'Institutional', icon: Home },
                                { id: 'dept', label: 'Departmental', icon: Layers },
                                { id: 'faculty-anal', label: 'Faculty Analytics', icon: Users },
                                { id: 'predictive', label: 'Predictive', icon: Zap },
                                { id: 'users', label: 'Directory', icon: Users },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={cn(
                                        "flex items-center gap-2 px-6 py-3 rounded-full font-black transition-all text-[10px] uppercase tracking-widest whitespace-nowrap border-2",
                                        activeTab === tab.id
                                            ? "bg-olive-600 text-white border-olive-600 shadow-lg"
                                            : "text-olive-400 hover:text-olive-900 hover:bg-olive-50 border-transparent"
                                    )}
                                >
                                    <tab.icon className="h-4 w-4" />
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 pb-6 border-b border-olive-100/50">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 text-[10px] font-black tracking-widest uppercase w-fit shadow-sm">
                            <Zap className="h-3.5 w-3.5" /> System Active
                        </div>
                        <h2 className="text-3xl font-black tracking-tight text-olive-950 uppercase leading-none">Academic Intelligence</h2>
                        <p className="text-olive-500 font-bold text-base tracking-tight max-w-3xl">Institutional cognitive mapping and predictive analytics framework powered by specialized neural engines.</p>
                    </div>

                    {/* --- 1. GLOBAL DASHBOARD --- */}
                        {activeTab === 'global' && (
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }} 
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="w-full mt-4"
                            >
                                <GlobalDashboard 
                                    data={data} 
                                    setSelectedCluster={setSelectedCluster} 
                                    setIsInterventionOpen={setIsInterventionOpen} 
                                />
                            </motion.div>
                        )}

                        {/* --- FACULTY ANALYTICS TAB --- */}
                        {activeTab === 'faculty-anal' && (
                            <div className="w-full mt-4">
                                <FacultyAnalyticsTab />
                            </div>
                        )}

                        {/* --- STUDENT INTELLIGENCE TAB --- */}
                        {activeTab === 'stud-intel' && (
                            <div className="w-full mt-4">
                                <StudentIntelligenceTab />
                            </div>
                        )}

                        {/* --- SUBJECT INTELLIGENCE TAB --- */}
                        {activeTab === 'subj-intel' && (
                                <SubjectIntelligenceTab initialSubjectId={slug?.[1]} />
                        )}

                        {/* --- 2. DEPARTMENT INTELLIGENCE (NEW) --- */}
                        {activeTab === 'dept-intel' && currentDept && (
                            <div className="w-full mt-4">
                                <DepartmentIntelligence currentDept={currentDept} />
                            </div>
                        )}

                        {/* --- 2B. DEPARTMENTAL VIEW (OLD) --- */}
                        {activeTab === 'dept' && (
                            <div className="w-full mt-4">
                                <DepartmentalTab />
                            </div>
                        )}

                        {/* --- SKILL INTELLIGENCE TAB --- */}
                        {activeTab === 'skill-intel' && (
                            <div className="w-full mt-4">
                                <SkillIntelligenceTab />
                            </div>
                        )}

                        {/* --- CAREER PREDICTION TAB --- */}
                        {activeTab === 'career-pred' && (
                            <div className="w-full mt-4">
                                <CareerPredictionTab />
                            </div>
                        )}

                        {/* --- INTERVENTION CENTER TAB --- */}
                        {activeTab === 'interv-center' && (
                            <div className="w-full mt-4">
                                <InterventionCentreTab />
                            </div>
                        )}

                        {/* --- 3. PREDICTIVE VIEW --- */}
                        {activeTab === 'predictive' && (
                            <div className="w-full space-y-8 lg:col-span-12">
                                <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white p-8 rounded-3xl border border-olive-200 shadow-lg relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-8 opacity-5">
                                        <Zap className="h-40 w-40 text-olive-900" />
                                    </div>
                                    <div className="relative z-10 w-full md:w-auto flex-1">
                                        <h3 className="text-2xl font-black text-olive-900 mb-2 uppercase tracking-tight">Next Semester Rank Prediction</h3>
                                        <p className="text-olive-600 font-bold text-sm lg:text-base">AI Engine is ready to simulate academic performance based on historical vectors.</p>
                                        
                                        <div className="flex flex-wrap gap-28 mt-12">
                                            <div className="space-y-3 w-full sm:w-auto">
                                                <label className="text-lg uppercase tracking-[0.2em] text-olive-500 font-bold ml-2">Department View</label>
                                                <select 
                                                    value={predictiveDeptFilter}
                                                    onChange={(e) => setPredictiveDeptFilter(e.target.value)}
                                                    className="w-full sm:w-56 bg-white border border-olive-200 rounded-2xl px-6 py-5 text-2xl font-bold text-olive-900 focus:ring-4 focus:ring-olive-500/50 outline-none transition-all"
                                                >
                                                    <option value="ALL">Global Engine (All)</option>
                                                    <option value="AIML">AIML</option>
                                                    <option value="AGRI">AGRI</option>
                                                    <option value="EEE">EEE</option>
                                                    <option value="EIE">EIE</option>
                                                    <option value="ECE">ECE</option>
                                                    <option value="BT">BT</option>
                                                    <option value="BME">BME</option>
                                                    <option value="CIVIL">CIVIL</option>
                                                    <option value="IT">IT</option>
                                                    <option value="MECH">MECH</option>
                                                    <option value="MECHATRONICS">MECHATRONICS</option>
                                                    <option value="CSE">CSE</option>
                                                    <option value="FT">FT</option>
                                                    <option value="FD">FD</option>
                                                    <option value="AIDS">AIDS</option>
                                                </select>
                                            </div>
                                            <div className="space-y-3 w-full sm:w-auto">
                                                <label className="text-lg uppercase tracking-[0.2em] text-olive-500 font-bold ml-2">Academic Year</label>
                                                <select 
                                                    value={predictiveYearFilter}
                                                    onChange={(e) => setPredictiveYearFilter(e.target.value)}
                                                    className="w-full sm:w-56 bg-white border border-olive-200 rounded-2xl px-6 py-5 text-2xl font-bold text-olive-900 focus:ring-4 focus:ring-olive-500/50 outline-none transition-all"
                                                >
                                                    <option value="ALL">All Cohorts</option>
                                                    <option value="1">Alpha (Year 1)</option>
                                                    <option value="2">Beta (Year 2)</option>
                                                    <option value="3">Gamma (Year 3)</option>
                                                    <option value="4">Delta (Year 4)</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                    <Button 
                                        onClick={fetchPredictiveRanksData}
                                        disabled={isGeneratingRanks}
                                        className="relative z-10 h-14 px-8 bg-olive-600 hover:bg-olive-500 text-olive-900 font-bold rounded-xl shadow-md border-none uppercase tracking-widest text-base transition-all w-full md:w-auto mt-10 md:mt-0"
                                    >
                                        {isGeneratingRanks ? <RefreshCw className="h-5 w-5 shrink-0 animate-spin mr-3" /> : <Zap className="h-5 w-5 shrink-0 mr-3 shrink-0" />}
                                        {isGeneratingRanks ? 'Analyzing Vectors...' : 'Generate Rank Prediction'}
                                    </Button>
                                </div>

                                {predictiveRanks.length > 0 && (
                                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                                        <Card className="overflow-hidden rounded-2xl border border-olive-200 bg-[#F8FAF5]">
                                            <CardHeader className="bg-olive-50 border-b border-olive-200 px-6 py-4">
                                                <CardTitle className="text-xl font-bold uppercase tracking-tight flex items-center gap-3 text-olive-900">
                                                    <Award className="h-5 w-5 shrink-0 text-amber-400" />
                                                    Predicted Rank List
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent className="p-0">
                                                <div className="overflow-x-auto">
                                                    <table className="w-full text-left border-collapse">
                                                        <thead className="bg-white text-[10px] font-bold uppercase tracking-widest text-olive-500 border-b border-olive-200">
                                                            <tr>
                                                                <th className="px-6 py-4 whitespace-nowrap">Rank</th>
                                                                <th className="px-6 py-4 whitespace-nowrap">Student Name</th>
                                                                <th className="px-6 py-4 whitespace-nowrap">Current CGPA</th>
                                                                <th className="px-6 py-4 whitespace-nowrap">Predicted CGPA</th>
                                                                <th className="px-6 py-4 whitespace-nowrap">Status</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-white/5">
                                                            {predictiveRanks.map((student) => (
                                                                <tr key={student.student_id} className="hover:bg-olive-50 transition-all group border-b border-olive-200 min-h-[80px]">
                                                                    <td className="px-6 py-5">
                                                                        <div className="h-8 w-8 shrink-0 rounded-lg bg-white border border-olive-200 flex items-center justify-center font-bold text-base text-olive-900 shadow-sm">
                                                                            #{student.rank}
                                                                        </div>
                                                                    </td>
                                                                    <td className="px-6 py-5">
                                                                        <button 
                                                                            onClick={() => fetchStudentInsightData(student.student_id)}
                                                                            className="font-bold text-lg text-olive-700 hover:text-olive-600 transition-colors text-left"
                                                                        >
                                                                            {student.student_name}
                                                                        </button>
                                                                    </td>
                                                                    <td className="px-6 py-5 font-bold text-lg text-olive-500">
                                                                        {student.current_cgpa || '8.2'} 
                                                                    </td>
                                                                    <td className="px-6 py-5">
                                                                        <div className="px-3 py-1.5 bg-olive-100 border border-olive-200 rounded-lg inline-block font-bold text-lg text-olive-600">
                                                                            {student.predicted_cgpa}
                                                                        </div>
                                                                    </td>
                                                                    <td className="px-6 py-5">
                                                                        <span className="flex items-center gap-3 text-sm font-bold text-emerald-400 uppercase tracking-widest whitespace-nowrap">
                                                                            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
                                                                            Ascending Trajectory
                                                                        </span>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                )}
                            </div>
                        )}

                    {/* User Management & Security View */}
                    {
                        activeTab === 'users' && (
                            <div className="w-full pb-16 space-y-16">
                                {/* NEW: Security Method Selection Box */}
                                <Card className="border border-olive-200 bg-[#F8FAF5] rounded-2xl overflow-hidden">
                                    <div className="bg-white border-b border-olive-200 px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                                        <div className="text-olive-900 space-y-1 text-center sm:text-left">
                                            <h2 className="text-2xl font-bold tracking-tight flex items-center justify-center sm:justify-start gap-4 text-olive-900">
                                                <div className="h-10 w-10 shrink-0 rounded-xl bg-rose-50 flex items-center justify-center border border-rose-100 shadow-sm">
                                                    <ShieldCheck className="h-5 w-5 text-rose-600" />
                                                </div>
                                                Security Protocols
                                            </h2>
                                            <p className="text-xs font-bold text-olive-500 uppercase tracking-widest">Global Authentication Method</p>
                                        </div>
                                    </div>
                                    <div className="p-8 lg:p-10">
                                        <div className="grid gap-6 md:grid-cols-3">
                                            {[
                                                { id: "voice", icon: Mic, color: "olive", label: "Voice Logic", desc: 'Vocal Signature' },
                                                { id: "thumbsup", icon: ThumbsUp, color: "olive", label: "Bio-Gesture", desc: "Thumbs-Up Verification" },
                                                { id: "eyes", icon: Eye, color: "blue", label: "Neural-Blink", desc: "Triple Blink Detection" }
                                            ].map((method) => (
                                                <button
                                                    key={method.id}
                                                    className={`h-24 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all group shadow-sm ${method.id === "eyes" ? "bg-blue-50 border-blue-100 shadow-sm" : "bg-olive-50 border-olive-200 hover:bg-olive-100 hover:border-olive-300"}`}
                                                >
                                                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110 ${method.id === "eyes" ? "bg-blue-100 text-blue-600" : "bg-white text-olive-600"}`}>
                                                        <method.icon className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                                                    </div>
                                                    <div className="text-center px-4">
                                                        <p className={`text-sm font-bold uppercase tracking-tight ${method.id === "eyes" ? "text-blue-600" : "text-olive-700"}`}>{method.label}</p>
                                                        <p className="text-[8px] font-bold text-olive-500 uppercase tracking-widest mt-0.5">{method.desc}</p>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </Card>

                                <Card className="border border-olive-200 bg-[#F8FAF5] rounded-2xl overflow-hidden mt-8">
                                    <div className="bg-white border-b border-olive-200 px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                                        <div className="text-olive-900 space-y-1">
                                            <h2 className="text-2xl font-bold tracking-tight flex items-center gap-4 text-olive-900 uppercase">
                                                <div className="h-10 w-10 shrink-0 rounded-xl bg-olive-100 flex items-center justify-center border border-olive-200">
                                                    <UserCircle className="h-5 w-5 text-olive-600" />
                                                </div>
                                                User Directory
                                            </h2>
                                            <p className="text-xs font-bold text-olive-500 uppercase tracking-widest">Active nodes in institutional network</p>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex flex-wrap gap-6 items-center mb-6">
                                            <div className="flex bg-white border border-olive-200 rounded-xl p-1">
                                                <button
                                                    onClick={() => setUserType('student')}
                                                    className={cn(
                                                        "px-5 py-2.5 text-base font-semibold rounded-lg transition-all",
                                                        userType === 'student' ? "bg-olive-100 text-olive-900 shadow-sm" : "text-olive-600 hover:text-olive-900 hover:bg-olive-50"
                                                    )}
                                                >
                                                    Students
                                                </button>
                                                <button
                                                    onClick={() => setUserType('staff')}
                                                    className={cn(
                                                        "px-5 py-2.5 text-base font-semibold rounded-lg transition-all",
                                                        userType === 'staff' ? "bg-olive-100 text-olive-900 shadow-sm" : "text-olive-600 hover:text-olive-900 hover:bg-olive-50"
                                                    )}
                                                >
                                                    Faculty
                                                </button>
                                            </div>
                                            <Button
                                                onClick={() => userType === 'student' ? setIsAddStudentOpen(true) : setIsAddStaffOpen(true)}
                                                className="bg-olive-600 hover:bg-olive-500 border border-indigo-500/50 text-olive-900 shadow-[0_0_15px_rgba(79,70,229,0.3)] h-11 text-base font-semibold px-6 rounded-xl transition-all"
                                            >
                                                Add {userType === 'student' ? 'Student' : 'Faculty'}
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="p-8 lg:p-10 space-y-8">
                                        <div className="relative">
                                            <div className="relative flex items-center bg-white border border-olive-200 rounded-xl px-4 h-12 w-full shadow-inner focus-within:border-olive-500 focus-within:ring-2 focus-within:ring-olive-500/10 transition-all">
                                                <Search className="h-5 w-5 shrink-0 text-olive-400 shrink-0" />
                                                <input
                                                    type="text"
                                                    placeholder={`Query ${userType} databases...`}
                                                    className="w-full h-full bg-transparent pl-3 border-none font-medium text-olive-900 placeholder:text-olive-300 focus:ring-0 outline-none text-sm"
                                                    value={searchQuery}
                                                    onChange={(e) => setSearchQuery(e.target.value)}
                                                />
                                                {isSearching && <RefreshCw className="h-4 w-4 shrink-0 text-olive-600 animate-spin shrink-0" />}
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            {isSearching ? (
                                                <div className="text-center py-12">
                                                    <Loader2 className="h-10 w-10 shrink-0 text-olive-600 animate-spin mx-auto mb-3" />
                                                    <p className="font-bold text-olive-400 text-xs uppercase tracking-widest">Accessing Secure Records...</p>
                                                </div>
                                            ) : searchResults.length > 0 ? (
                                                <div className="space-y-2">
                                                    {searchResults.map((user) => (
                                                        <div key={user.id} className="flex flex-col md:flex-row md:items-center justify-between p-6 rounded-xl border border-olive-100 bg-white hover:bg-olive-50 transition-all group">
                                                            <div className="flex items-center gap-6">
                                                                <div className="h-12 w-12 shrink-0 rounded-lg bg-olive-100 flex items-center justify-center text-olive-600 font-bold text-xl border border-olive-200 shadow-sm">
                                                                    {(user.name || user.full_name || '?')[0]}
                                                                </div>
                                                                <div>
                                                                    <p className="font-bold text-olive-900 text-base tracking-tight">
                                                                        {user.name || user.full_name}
                                                                    </p>
                                                                    <div className="flex items-center gap-4 mt-1">
                                                                        <span className="text-[10px] font-bold text-olive-500 uppercase tracking-widest bg-olive-50 px-2 py-0.5 rounded border border-olive-100">
                                                                            ID: {userType === 'student' ? (user.roll_number || 'N/A') : (user.staff_id || 'N/A')}
                                                                        </span>
                                                                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                                                                            {user.department || 'GENERAL'}
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center gap-4 mt-4 md:mt-0">
                                                                <Link href={`/admin/${userType === 'student' ? 'students' : 'staff'}/${user.id}`}>
                                                                    <Button variant="outline" className="h-9 w-9 shrink-0 rounded-lg border-olive-200 bg-white hover:bg-olive-100 hover:text-olive-900 transition-all text-olive-600 p-0">
                                                                        <ArrowUpRight className="h-4 w-4 shrink-0 shrink-0" />
                                                                    </Button>
                                                                </Link>
                                                                <Button
                                                                    variant="outline"
                                                                    onClick={() => handleDeleteUser(user.id)}
                                                                    className="h-9 w-9 shrink-0 rounded-lg border-rose-100 bg-rose-50 hover:bg-rose-100 transition-all text-rose-500 p-0"
                                                                >
                                                                    <Trash2 className="h-4 w-4 shrink-0 shrink-0" />
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="text-center py-20 rounded-3xl border border-dashed border-olive-200 bg-olive-50">
                                                    <h3 className="text-lg font-semibold text-olive-600 mb-1">
                                                        {searchQuery ? `No matches identified for "${searchQuery}"` : `No ${userType}s found in the database`}
                                                    </h3>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        )
                    }


            {/* 11. Footer */}
            <footer className="mt-20 border-t border-olive-200 bg-white py-8 px-8">
                <div className="w-full mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-6">
                        <div className="h-10 w-10 shrink-0 rounded-lg bg-white flex items-center justify-center text-olive-500">
                            <ShieldCheck className="h-5 w-5 shrink-0" />
                        </div>
                        <p className="text-sm font-bold text-olive-500 uppercase tracking-tight">Student Academic Platform v4.0 (AI Unleashed)</p>
                    </div>
                    <div className="flex gap-8">
                        <a href="#" className="text-xs font-bold text-olive-600 uppercase tracking-widest hover:text-olive-900 transition-colors">Documentation</a>
                        <a href="#" className="text-xs font-bold text-olive-600 uppercase tracking-widest hover:text-olive-900 transition-colors">API Status</a>
                        <a href="#" className="text-xs font-bold text-olive-600 uppercase tracking-widest hover:text-olive-900 transition-colors">Contact Support</a>
                    </div>
                </div>
            </footer>

            {/* Custom Global Styles for Premium Aesthetics */}
            <style jsx global>{`
        body {
          font-family: system-ui, -apple-system, sans-serif;
        }

        .recharts-cartesian-grid-horizontal line, 
        .recharts-cartesian-grid-vertical line {
            stroke: rgba(0,0,0,0.05);
        }
        
        .recharts-polar-grid-angle line,
        .recharts-polar-grid-concentric polygon {
            stroke: rgba(0,0,0,0.1) !important;
        }
        
        text.recharts-text, text.recharts-cartesian-axis-tick-value {
            fill: #1F2937 !important; /* text-slate-400 */
        }
    `}</style>

            {/* --- Interactive Modals --- */}
            <InterventionModal
                isOpen={isInterventionOpen}
                onClose={() => setIsInterventionOpen(false)}
                cluster={selectedCluster}
            />
            <GlobalActionPlanModal
                isOpen={isActionPlanOpen}
                onClose={() => setIsActionPlanOpen(false)}
                data={data}
            />
            <AddStudentModal
                isOpen={isAddStudentOpen}
                onClose={() => setIsAddStudentOpen(false)}
                onSuccess={() => { performSearch(); }}
            />
            <AddStaffModal
                isOpen={isAddStaffOpen}
                onClose={() => setIsAddStaffOpen(false)}
                onSuccess={() => { performSearch(); }}
            />
            <StudentPredictionInsightPanel
                isOpen={isPredictionInsightOpen}
                onClose={() => setIsPredictionInsightOpen(false)}
                data={selectedStudentPrediction}
                loading={isInsightLoading}
            />
                    </div>
                </main>
            </div>
    );
}
