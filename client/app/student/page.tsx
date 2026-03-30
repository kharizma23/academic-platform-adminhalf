"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Activity,
    Target,
    Zap,
    TrendingUp,
    ArrowUpRight,
    CheckCircle2,
    Circle,
    Calendar,
    Clock,
    Plus,
    BrainCircuit,
    Sparkles,
    MessageSquare,
    ChevronRight,
    LayoutDashboard,
    ListTodo,
    Play,
    RotateCcw,
    Loader2,
    Search,
    Trophy,
    UserCheck
} from "lucide-react"
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"

export default function StudentDashboard() {
    const router = useRouter()
    const [student, setStudent] = useState<any>(null)
    const [todos, setTodos] = useState<any[]>([])
    const [studyPlan, setStudyPlan] = useState<any[]>([])
    const [newTodo, setNewTodo] = useState("")
    const [goal, setGoal] = useState("")
    const [isGenerating, setIsGenerating] = useState(false)
    const [loading, setLoading] = useState(true)
    const [feedbackList, setFeedbackList] = useState<any[]>([])
    const [activeTaskId, setActiveTaskId] = useState<string | null>(null)
    const [seconds, setSeconds] = useState(1500) // 25 minutes default
    const [showReschedule, setShowReschedule] = useState<string | null>(null) // todoId
    const [rescheduleDate, setRescheduleDate] = useState("")
    const [searchTerm, setSearchTerm] = useState("")
    const [highlightedDays, setHighlightedDays] = useState<number[]>([])

    useEffect(() => {
        let interval: any
        if (activeTaskId) {
            interval = setInterval(() => {
                setSeconds(prev => (prev > 0 ? prev - 1 : 0))
            }, 1000)
        } else {
            setSeconds(1500)
        }
        return () => clearInterval(interval)
    }, [activeTaskId])

    useEffect(() => {
        fetchData()
    }, [])

    const getApiUrl = (path: string) => {
        const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
        return `http://${hostname}:8000${path}`;
    };

    const fetchData = async () => {
        const token = localStorage.getItem('token')
        const headers = { 'Authorization': `Bearer ${token}` }

        try {
            const profileRes = await fetch(getApiUrl("/student/profile"), { headers })
            if (profileRes.status === 401) {
                router.push("/")
                return
            }
            if (profileRes.ok) setStudent(await profileRes.json())

            const todosRes = await fetch(getApiUrl("/student/todos"), { headers })
            if (todosRes.ok) setTodos(await todosRes.json())

            const planRes = await fetch(getApiUrl("/student/study-plan"), { headers })
            if (planRes.ok) setStudyPlan(await planRes.json())

            const feedbackRes = await fetch(getApiUrl("/student/feedback"), { headers })
            if (feedbackRes.ok) setFeedbackList(await feedbackRes.json())
        } catch (error) {
            console.error("Failed to fetch dashboard data", error)
        } finally {
            setLoading(false)
        }
    }

    const handleAddTodo = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!newTodo) return

        const token = localStorage.getItem('token')
        const response = await fetch(getApiUrl("/student/todos"), {
            method: "POST",
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ task_name: newTodo, student_id: student?.id })
        })

        if (response.ok) {
            setNewTodo("")
            fetchData()
        }
    }

    const handleGenerateRoadmap = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!goal.trim()) return

        setIsGenerating(true)
        try {
            const token = localStorage.getItem('token')
            const response = await fetch(getApiUrl('/student/generate-roadmap'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ goal })
            })

            if (response.ok) {
                setGoal("")
                fetchData()
            }
        } catch (error) {
            console.error("Error generating roadmap:", error)
        } finally {
            setIsGenerating(false)
        }
    }

    const handleRescheduleTodo = async (e?: React.FormEvent) => {
        if (e) e.preventDefault()
        if (!showReschedule || !rescheduleDate) return

        try {
            const token = localStorage.getItem('token')
            let targetId = showReschedule;

            if (showReschedule.startsWith('plan-')) {
                const planId = showReschedule.split('-')[1];
                const planItem = studyPlan.find(p => p.id === planId);
                if (planItem) {
                    const createRes = await fetch(getApiUrl('/student/todos'), {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        },
                        body: JSON.stringify({
                            task_name: planItem.topic,
                            difficulty: "Medium",
                            priority: "Medium",
                            status: "Not Started"
                        })
                    });
                    if (createRes.ok) {
                        const newTodo = await createRes.json();
                        targetId = newTodo.id;
                    }
                }
            }

            await fetch(getApiUrl(`/student/todos/${targetId}/reschedule`), {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ due_date: rescheduleDate })
            })
            setShowReschedule(null)
            setRescheduleDate("")
            fetchData()
        } catch (error) {
            console.error("Error rescheduling todo:", error)
            fetchData()
        }
    }

    const handleMapClick = (topic: string) => {
        const baseTopicMatch = topic.match(/\[.*?\][^(]+/);
        if (baseTopicMatch) {
            setSearchTerm(baseTopicMatch[0].trim());
        } else {
            setSearchTerm(topic.split(" (Day")[0].trim());
        }

        const searchInput = document.getElementById("roadmap-search");
        if (searchInput) {
            searchInput.focus();
            searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    const handleStartTask = async (id: string, e?: React.MouseEvent) => {
        if (e) {
            e.preventDefault()
            e.stopPropagation()
        }

        let targetId = id
        const token = localStorage.getItem('token')

        try {
            if (id.startsWith('plan-') || id.startsWith('extra-')) {
                let taskName = "";
                if (id.startsWith('plan-')) {
                    const planId = id.split('-')[1];
                    const planItem = studyPlan.find(p => p.id.toString() === planId);
                    if (planItem) {
                        taskName = planItem.topic;
                        const hrsMatch = planItem.topic.match(/- (\d+) Hrs/);
                        if (hrsMatch) {
                            setSeconds(parseInt(hrsMatch[1], 10) * 3600);
                        } else {
                            setSeconds(1500);
                        }
                    }
                } else if (id.startsWith('extra-')) {
                    taskName = decodeURIComponent(id.replace('extra-', ''));
                    setSeconds(1500);
                }

                if (taskName) {
                    const createRes = await fetch(getApiUrl('/student/todos'), {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        },
                        body: JSON.stringify({
                            task_name: taskName,
                            difficulty: id.startsWith('extra-') ? "Medium" : "High",
                            priority: "Medium",
                            status: "Not Started"
                        })
                    });
                    if (createRes.ok) {
                        const newTodo = await createRes.json();
                        targetId = newTodo.id;
                    } else {
                        return;
                    }
                }
            }

            // Optimistic UI update
            setTodos(prev => prev.map(t => t.id === targetId ? { ...t, status: 'In Progress' } : t))
            setActiveTaskId(targetId)

            const response = await fetch(getApiUrl(`/student/todos/${targetId}/start`), {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            })
            if (response.ok) {
                fetchData()
            } else {
                fetchData() // revert if error
            }
        } catch (error) {
            console.error("Error starting task:", error)
            fetchData() // revert
        }
    }

    const handleCompleteTask = async (id: string, e?: React.MouseEvent) => {
        if (e) {
            e.preventDefault()
            e.stopPropagation()
        }

        let targetId = id
        const token = localStorage.getItem('token')

        try {
            if (id.startsWith('plan-') || id.startsWith('extra-')) {
                let taskName = "";
                if (id.startsWith('plan-')) {
                    const planId = id.split('-')[1];
                    const planItem = studyPlan.find(p => p.id === planId);
                    if (planItem) taskName = planItem.topic;
                } else if (id.startsWith('extra-')) {
                    taskName = decodeURIComponent(id.replace('extra-', ''));
                }

                if (taskName) {
                    const createRes = await fetch(getApiUrl('/student/todos'), {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        },
                        body: JSON.stringify({
                            task_name: taskName,
                            difficulty: id.startsWith('extra-') ? "Medium" : "High",
                            priority: "Medium",
                            status: "Not Started"
                        })
                    });
                    if (createRes.ok) {
                        const newTodo = await createRes.json();
                        targetId = newTodo.id;
                    } else {
                        return;
                    }
                }
            }

            // Optimistic UI update
            setTodos(prev => prev.map(t => t.id === targetId ? { ...t, status: 'Completed', is_completed: true } : t))
            setActiveTaskId(null)

            const response = await fetch(getApiUrl(`/student/todos/${targetId}/complete`), {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            })
            if (response.ok) {
                fetchData() // Refetch everything to get new XP and stats!
            } else {
                fetchData() // revert
            }
        } catch (error) {
            console.error("Error completing task:", error)
            fetchData() // revert
        }
    }

    const toggleTodo = async (id: string) => {
        const token = localStorage.getItem('token')
        await fetch(getApiUrl(`/student/todos/${id}`), {
            method: "PATCH",
            headers: { 'Authorization': `Bearer ${token}` }
        })
        fetchData()
    }

    if (loading) return (
        <div className="flex items-center justify-center h-[600px]">
            <div className="h-48 w-28 shrink-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
    )

    return (
        <main className="flex-1 p-6 md:p-8 space-y-8 w-full mx-auto min-h-screen bg-[#F8FAF5]">
            <div className="flex flex-col lg:flex-row gap-[40rem] animate-in pb-20">
                {/* Main Content Area */}
                <div className="flex-1 space-y-16">
                    <div className="flex flex-col gap-8">
                        <h1 className="text-8xl md:text-[9rem] font-black tracking-normal text-olive-900 mb-4 uppercase leading-none">Student Interface</h1>
                        <p className="text-2xl md:text-4xl text-olive-700 font-extrabold tracking-[0.2em] uppercase">Welcome back, <span className="text-olive-900 font-black border-b-4 border-olive-600 pb-2">{student?.user?.full_name || "Scholar"}</span>. Ready to reach your goals today?</p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid gap-28 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                        <StatCard
                            title="Daily Streak"
                            value={student?.streak_count || "0"}
                            subValue="Days active"
                            icon={Zap}
                            color="text-amber-600"
                            iconColor="text-amber-600"
                        />
                        <StatCard
                            title="Productivity XP"
                            value={student?.xp_points || "0"}
                            subValue="Tasks completed"
                            icon={Sparkles}
                            color="text-emerald-600"
                            iconColor="text-emerald-600"
                        />
                        <StatCard
                            title="Growth Index"
                            value={student?.growth_index?.toFixed(1) || "0.0"}
                            subValue="Skill progression rate"
                            icon={TrendingUp}
                            color="text-olive-900"
                            iconColor="text-olive-600"
                        />
                        <StatCard
                            title="Current CGPA"
                            value={student?.current_cgpa?.toFixed(2) || "0.00"}
                            subValue="Cumulative"
                            icon={Activity}
                            color="text-olive-900"
                            iconColor="text-blue-600"
                        />
                    </div>

                    <div className="grid gap-36 lg:grid-cols-2">
                        {/* Daily Roadmap Card */}
                        <Card className="neon-card lg:col-span-1 h-full flex flex-col border-[4px] border-olive-200 rounded-[2rem] bg-white shadow-sm overflow-hidden">
                            <CardHeader className="p-16 border-b-[4px] border-olive-200 bg-olive-50">
                                <div className="flex items-center justify-between">
                                    <CardTitle className="flex items-center gap-4 text-2xl font-bold tracking-tight text-olive-900 uppercase">
                                        <Zap className="h-6 w-6 shrink-0 text-amber-500 shrink-0" />
                                        Daily Roadmap
                                    </CardTitle>
                                    <div className="flex items-center gap-48">
                                        <span className="h-4 w-4 shrink-0 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                                        <span className="text-2xl font-black text-emerald-500 uppercase tracking-[0.3em]">Active</span>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="p-0 flex-1 flex flex-col min-h-0 overflow-hidden px-6 pb-6 relative">
                                <form onSubmit={handleGenerateRoadmap} className="flex gap-32 mt-6 px-6">
                                    <div className="relative flex-1 group/input">
                                        <Input
                                            placeholder="What's your goal? (e.g., Master DSA)"
                                            value={goal}
                                            onChange={(e) => setGoal(e.target.value)}
                                            className="h-12 pl-5 pr-12 bg-olive-50 border-olive-100 focus:border-olive-300 focus:ring-4 focus:ring-olive-500/10 text-[17px] font-bold text-olive-900 rounded-xl transition-all"
                                            disabled={isGenerating}
                                        />
                                        <Sparkles className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-olive-400/40 group-focus-within/input:text-olive-600 transition-colors shrink-0" />
                                    </div>
                                    <Button
                                        type="submit"
                                        disabled={isGenerating || !goal.trim()}
                                        className="h-12 px-6 rounded-xl bg-sage-600 hover:bg-sage-600 text-white font-black text-[16px] uppercase tracking-widest shrink-0 shadow-[0_0_20px_rgba(148,171,144,0.3)] transition-all flex items-center gap-40"
                                    >
                                        {isGenerating ? <Loader2 className="h-4 w-4 shrink-0 animate-spin" /> : <Zap className="h-4 w-4 shrink-0 shrink-0" />}
                                    </Button>
                                </form>

                                <div className="mt-4 relative group/search px-6">
                                    <Search className="absolute left-10 top-1/2 -translate-y-1/2 h-4 w-4 text-olive-400 group-focus-within/search:text-olive-600 transition-colors shrink-0" />
                                    <Input
                                        placeholder="Search for a course or task..."
                                        className="h-10 pl-11 pr-4 bg-olive-50 border-olive-100 focus:border-olive-300 focus:ring-0 text-[17px] font-bold text-olive-900 rounded-xl transition-all"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>

                                <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar max-h-[450px] mt-4">
                                    {(() => {
                                        const activeTodos = todos.filter(t => !t.is_completed);
                                        const filteredTodos = activeTodos.filter(t => t.task_name.toLowerCase().includes(searchTerm.toLowerCase()));
                                        let results = [...filteredTodos];
                                        if (searchTerm.trim().length > 0) {
                                            const planMatchesMap = new Map();
                                            studyPlan.forEach(p => {
                                                if (p.is_completed) return;

                                                const baseTopicMatch = p.topic.match(/(.*)\s+\(Day \d+\/\d+\)/);
                                                const baseTopic = baseTopicMatch ? baseTopicMatch[1].trim() : p.topic;

                                                if (baseTopic.toLowerCase().includes(searchTerm.toLowerCase())) {
                                                    if (!planMatchesMap.has(baseTopic)) {
                                                        const hrsMatch = p.topic.match(/- (\d+) Hrs/);
                                                        const hrs = hrsMatch ? parseInt(hrsMatch[1], 10) : 0;

                                                        const allDays = studyPlan.filter(d => d.topic.startsWith(baseTopic));
                                                        const totalDays = allDays.length;
                                                        const completedDays = allDays.filter(d => d.is_completed).length;
                                                        const totalHrs = totalDays * hrs;
                                                        const remainingHrs = (totalDays - completedDays) * hrs;

                                                        planMatchesMap.set(baseTopic, {
                                                            id: `plan-${p.id}`,
                                                            task_name: baseTopic,
                                                            difficulty: "Medium",
                                                            status: "Not Started",
                                                            is_completed: false,
                                                            is_from_plan: true,
                                                            base_topic: baseTopic,
                                                            all_plan_days: allDays.map(d => d.day_number),
                                                            hours_per_day: hrs,
                                                            total_days: totalDays,
                                                            completed_days: completedDays,
                                                            total_hrs: totalHrs,
                                                            remaining_hrs: remainingHrs
                                                        });
                                                    }
                                                }
                                            });
                                            const planMatches = Array.from(planMatchesMap.values());
                                            const existingNames = new Set(results.map(r => r.task_name.toLowerCase()));
                                            planMatches.forEach(pm => {
                                                if (!existingNames.has(pm.task_name.toLowerCase())) {
                                                    results.push(pm);
                                                    existingNames.add(pm.task_name.toLowerCase());
                                                }
                                            });

                                            // Dynamic Generation for arbitrary search terms
                                            if (results.length < 20 && searchTerm.trim().length > 1) {
                                                const extraPrefixes = [
                                                    "Master", "Deep Dive into", "Practice", "Optimize", "Scale",
                                                    "Review", "Advanced Concept:", "Build Project in", "Case Study:",
                                                    "Core logic of", "Architecture of", "Fundamentals of", "Troubleshoot",
                                                    "Deploy", "Test", "Analyze", "Design", "Implement", "Explore", "Research"
                                                ];
                                                let missingCount = 20 - results.length;
                                                let pIdx = 0;

                                                while (missingCount > 0 && pIdx < extraPrefixes.length) {
                                                    const prefix = extraPrefixes[pIdx];
                                                    const fakeTaskName = `${prefix} ${searchTerm.trim()}`;

                                                    if (!existingNames.has(fakeTaskName.toLowerCase())) {
                                                        results.push({
                                                            id: `extra-${encodeURIComponent(fakeTaskName)}`,
                                                            task_name: fakeTaskName,
                                                            difficulty: ["Master", "Optimize", "Scale", "Advanced Concept:", "Architecture of"].includes(prefix) ? "High" : "Medium",
                                                            status: "Not Started",
                                                            is_completed: false,
                                                            is_from_plan: false,
                                                            is_extra_search: true
                                                        });
                                                        existingNames.add(fakeTaskName.toLowerCase());
                                                        missingCount--;
                                                    }
                                                    pIdx++;
                                                }
                                            }
                                        }

                                        return results.map((todo) => {
                                            const normalizedTaskName = todo.task_name.toLowerCase();
                                            const matchPlan = studyPlan.find(p => p.topic && normalizedTaskName.includes(p.topic.toLowerCase())) ||
                                                (todo.is_from_plan ? studyPlan.find(p => p.topic?.toLowerCase() === normalizedTaskName) : null);
                                            const isInTask = !!matchPlan;

                                            return (
                                                <div
                                                    key={todo.id}
                                                    onClick={() => {
                                                        if (todo.is_from_plan && todo.all_plan_days) {
                                                            setHighlightedDays(todo.all_plan_days);
                                                            setTimeout(() => setHighlightedDays([]), 3000);
                                                            document.getElementById('progress-map-container')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                                        } else if (matchPlan) {
                                                            setHighlightedDays([matchPlan.day_number]);
                                                            setTimeout(() => setHighlightedDays([]), 3000);
                                                            document.getElementById('progress-map-container')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                                        }
                                                    }}
                                                    className={cn(
                                                        "flex flex-col gap-40 p-5 rounded-2xl border transition-all duration-300",
                                                        matchPlan ? "cursor-pointer" : "",
                                                        todo.is_completed ? "bg-emerald-500/5 border-emerald-500/20 opacity-80" :
                                                            todo.status === "In Progress" ? "bg-indigo-500/10 border-indigo-500/30 border-animate" :
                                                                "bg-[#13151A] border-white/5 hover:border-indigo-500/30"
                                                    )}
                                                >
                                                    <div className="flex items-start justify-between gap-32">
                                                        <div className="flex-1 min-w-0">
                                                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                                                                {isInTask ? (
                                                                    <span
                                                                        className="px-2 py-0.5 rounded-full bg-olive-100 text-olive-600 text-[10px] font-black uppercase border border-olive-200"
                                                                    >
                                                                        In Task {matchPlan ? `(Day ${matchPlan.day_number})` : ''}
                                                                    </span>
                                                                ) : (
                                                                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-black uppercase border border-slate-200">Out of Task</span>
                                                                )}
                                                                <span className={cn(
                                                                    "px-2 py-0.5 rounded-full text-[10px] font-black uppercase border",
                                                                    todo.difficulty === "High" ? "bg-rose-100 text-rose-600 border-rose-200" : "bg-blue-100 text-blue-600 border-blue-200"
                                                                )}>{todo.difficulty}</span>
                                                                {todo.due_date && <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-600 text-[10px] font-black uppercase border border-amber-200">Scheduled: {new Date(todo.due_date).toLocaleDateString()}</span>}
                                                            </div>
                                                            <h4 className="text-xl font-black text-olive-900 leading-tight truncate uppercase tracking-tight">{todo.task_name}</h4>
                                                            {todo.is_from_plan && todo.total_days > 1 && (
                                                                <div className="mt-2 text-xs flex items-center gap-4 text-olive-400 font-bold">
                                                                    <span className="flex items-center gap-1 bg-olive-50 px-2 py-1 rounded"><Calendar className="w-3 h-3 text-olive-600" /> {todo.completed_days} / {todo.total_days} Days Covered</span>
                                                                    <span className="flex items-center gap-1 bg-olive-50 px-2 py-1 rounded"><Clock className="w-3 h-3 text-amber-600" /> {todo.remaining_hrs} Hrs Remaining</span>
                                                                </div>
                                                            )}
                                                            {todo.status === "In Progress" && (
                                                                <div className="flex items-center gap-40 mt-3">
                                                                    <div className="h-2 w-32 shrink-0 bg-olive-100 rounded-full overflow-hidden">
                                                                        <div className="h-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]" style={{ width: `${(seconds / (todo.hours_per_day ? todo.hours_per_day * 3600 : 1500)) * 100}%` }} />
                                                                    </div>
                                                                    <span className="text-3xl font-black text-indigo-400 tracking-wider">
                                                                        {(() => {
                                                                            const h = Math.floor(seconds / 3600);
                                                                            const m = Math.floor((seconds % 3600) / 60);
                                                                            const s = seconds % 60;
                                                                            return h > 0 ? `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}` : `${m}:${s.toString().padStart(2, '0')}`;
                                                                        })()}
                                                                    </span>
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            {!todo.is_completed ? (
                                                                <>
                                                                    {todo.status === "Not Started" ? (
                                                                        <Button variant="ghost" size="sm" className="h-8 rounded-xl bg-olive-50 text-olive-600 hover:bg-olive-100 text-xs font-bold px-3 border border-olive-100" onClick={() => handleStartTask(todo.id)}>
                                                                            <Play className="h-3 w-3 shrink-0 mr-1.5 text-olive-600" /> Start
                                                                        </Button>
                                                                    ) : (
                                                                        <Button variant="ghost" size="sm" className="h-8 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-100 text-xs font-bold px-3 border border-emerald-100" onClick={(e) => handleCompleteTask(todo.id, e)}>
                                                                            <CheckCircle2 className="h-3 w-3 shrink-0 mr-1.5" /> Complete
                                                                        </Button>
                                                                    )}
                                                                    <Button variant="ghost" size="sm" className="h-8 rounded-xl bg-olive-50 text-olive-600 hover:bg-olive-100 text-xs font-bold px-3 border border-olive-100" onClick={() => setShowReschedule(todo.id)}>
                                                                        <RotateCcw className="h-3 w-3 shrink-0 mr-1.5 text-olive-400" /> Reschedule
                                                                    </Button>
                                                                </>
                                                            ) : <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-500" />}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        });
                                    })()}
                                </div>
                            </CardContent>
                        </Card>

                        <div className="flex flex-col gap-36 lg:h-full">
                            <Card className="neon-card flex-1 flex flex-col border-[4px] border-olive-200 rounded-[2rem] bg-white shadow-sm">
                                <CardHeader className="p-16 border-b-[4px] border-olive-200 bg-olive-50">
                                    <CardTitle className="flex items-center gap-4 text-2xl font-bold tracking-tight text-olive-900 uppercase">
                                        <Calendar className="h-6 w-6 shrink-0 text-olive-600" />
                                        100-Day Progress Map
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-16 flex-1 flex flex-col justify-center" id="progress-map-container">
                                    <div className="grid grid-cols-10 gap-3">
                                        {studyPlan.map((day) => (
                                            <div
                                                key={day.id}
                                                onClick={() => handleMapClick(day.topic)}
                                                className={cn(
                                                    "aspect-square rounded-md flex items-center justify-center border transition-all cursor-pointer group relative",
                                                    highlightedDays.includes(day.day_number) ? "bg-white text-black font-black border-white shadow-[0_0_20px_rgba(255,255,255,0.8)] animate-pulse scale-110 z-10" :
                                                        day.is_completed ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300" :
                                                            day.is_rescheduled ? "bg-amber-500/20 border-amber-500/50 text-amber-400 font-black shadow-[0_0_15px_rgba(245,158,11,0.2)]" :
                                                                "bg-olive-100 border-olive-300 text-olive-700 hover:border-olive-400 hover:text-olive-800"
                                                )}
                                            >
                                                <span className="text-sm font-black">{day.day_number}</span>
                                                <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 bg-white border-2 border-olive-200 text-olive-900 text-xs p-4 rounded-2xl opacity-0 group-hover:opacity-100 transition-all pointer-events-none shadow-2xl scale-95 group-hover:scale-100 origin-bottom">
                                                    <div className="font-black text-olive-600 mb-2 uppercase tracking-widest flex items-center gap-2">
                                                        <Calendar className="h-3 w-3 shrink-0" /> Day {day.day_number} Progress
                                                    </div>
                                                    <div className="text-[10px] font-bold text-olive-400 mb-3 border-b border-olive-100 pb-2">Target: {day.topic}</div>
                                                    {day.is_rescheduled && !day.is_completed && (
                                                        <div className="text-amber-400 text-[16px] font-bold mb-2 flex items-center gap-1">
                                                            <Clock className="w-3 h-3" /> Scheduled for later
                                                        </div>
                                                    )}
                                                    {day.completed_tasks && day.completed_tasks.length > 0 ? (
                                                        <div className="space-y-2">
                                                            {day.completed_tasks.map((task: any, idx: number) => (
                                                                <div key={idx} className="bg-emerald-50 p-2 rounded-lg border border-emerald-100 text-emerald-700 font-bold">
                                                                    {task.task_name}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    ) : <div className="text-slate-600 italic">No tasks yet.</div>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="neon-card flex-1 min-h-[300px] border-[4px] border-olive-200 rounded-[2rem] bg-white shadow-sm overflow-hidden">
                                <CardHeader className="p-16 border-b-[4px] border-olive-200 bg-olive-50">
                                    <CardTitle className="flex items-center gap-4 text-2xl font-bold tracking-tight text-olive-900 uppercase">
                                        <Trophy className="h-6 w-6 shrink-0 text-amber-500" />
                                        Extra Achievements
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-16 overflow-y-auto max-h-[350px] custom-scrollbar">
                                    <div className="space-y-3">
                                        {(() => {
                                            const studyPlanTopics = studyPlan.map(d => d.topic?.toLowerCase() || "");
                                            const completedTodos = todos.filter(t => t.is_completed);
                                            const rawExtraTasks = completedTodos
                                                .filter(t => !studyPlanTopics.some(topic => topic.includes(t.task_name.toLowerCase()) || t.task_name.toLowerCase().includes(topic.replace("study:", "").trim())));

                                            const seenNames = new Set();
                                            const extraTasks = [];
                                            for (const t of rawExtraTasks) {
                                                if (!seenNames.has(t.task_name.toLowerCase())) {
                                                    seenNames.add(t.task_name.toLowerCase());
                                                    extraTasks.push(t);
                                                }
                                            }

                                            return extraTasks.length > 0 ? extraTasks.map((task: any, idx) => (
                                                <div key={idx} className="flex items-center gap-4 p-3 bg-olive-50 border border-olive-100 rounded-xl">
                                                    <Trophy className="h-4 w-4 shrink-0 text-amber-500" />
                                                    <div className="flex-1 text-sm font-bold text-olive-800">{task.task_name}</div>
                                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                                                </div>
                                            )) : <p className="text-xs text-olive-400 text-center uppercase tracking-widest">No extra feats yet</p>
                                        })()}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Staff Feedback Section */}
                    {feedbackList.length > 0 && (
                        <Card className="neon-card overflow-hidden border-[4px] border-olive-200 rounded-[2rem] bg-white shadow-sm">
                            <CardHeader className="bg-olive-50 border-b-[4px] border-olive-200 p-16">
                                <div className="flex items-center justify-between">
                                    <CardTitle className="flex items-center gap-4 text-2xl font-bold tracking-tight text-olive-900 uppercase">
                                        <MessageSquare className="h-6 w-6 shrink-0 text-blue-500" />
                                        Staff Feedback
                                    </CardTitle>
                                    <span className="text-xs font-semibold text-olive-500 bg-white px-3 py-1 rounded-full border border-olive-200">
                                        {feedbackList.length} Evaluation{feedbackList.length > 1 ? 's' : ''} Received
                                    </span>
                                </div>
                            </CardHeader>
                            <CardContent className="p-16 space-y-8">
                                {feedbackList.map((fb: any, idx: number) => {
                                    const metrics = [
                                        { label: 'Technical Clarity', key: 'q1_technical_clarity' },
                                        { label: 'Problem Solving', key: 'q2_problem_solving' },
                                        { label: 'Code Efficiency', key: 'q3_code_efficiency' },
                                        { label: 'Algorithm Knowledge', key: 'q4_algorithm_knowledge' },
                                        { label: 'Debugging Skills', key: 'q5_debugging_skills' },
                                        { label: 'Concept Application', key: 'q6_concept_application' },
                                        { label: 'Mathematical Aptitude', key: 'q7_mathematical_aptitude' },
                                        { label: 'System Design', key: 'q8_system_design' },
                                        { label: 'Documentation', key: 'q9_documentation_quality' },
                                        { label: 'Test Coverage', key: 'q10_test_coverage_awareness' },
                                        { label: 'Presentation', key: 'q11_presentation_skills' },
                                        { label: 'Collaborative Spirit', key: 'q12_collaborative_spirit' },
                                        { label: 'Adaptability', key: 'q13_adaptability' },
                                        { label: 'Curiosity Level', key: 'q14_curiosity_level' },
                                        { label: 'Deadline Discipline', key: 'q15_deadline_discipline' },
                                        { label: 'Resourcefulness', key: 'q16_resourcefulness' },
                                        { label: 'Critical Thinking', key: 'q17_critical_thinking' },
                                        { label: 'Punctuality', key: 'q18_puncuality' },
                                        { label: 'Peer Mentoring', key: 'q19_peer_mentoring' },
                                        { label: 'Leadership Potential', key: 'q20_leadership_potential' },
                                        { label: 'Ethical Awareness', key: 'q21_ethical_awareness' },
                                        { label: 'Feedback Receptivity', key: 'q22_feedback_receptivity' },
                                        { label: 'Passion for Field', key: 'q23_passion_for_field' },
                                        { label: 'Originality of Ideas', key: 'q24_originality_of_ideas' },
                                        { label: 'Consistency Index', key: 'q25_consistency_index' },
                                    ];
                                    return (
                                        <div key={fb.id || idx} className="space-y-4 p-8 bg-olive-50/50 rounded-2xl border-2 border-olive-100">
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-4 border-b border-olive-100">
                                                <div>
                                                    <p className="text-xs font-bold text-olive-400 uppercase tracking-widest flex items-center gap-3">
                                                        Evaluation #{idx + 1}
                                                        <span className="text-olive-200 px-2">•</span>
                                                        <span className="text-olive-700 normal-case tracking-normal font-extrabold flex items-center gap-1.5 line-clamp-1">
                                                            <UserCheck className="w-4 h-4" />
                                                            {fb.faculty_name || "Faculty Member"}
                                                        </span>
                                                    </p>
                                                    {fb.detailed_remarks && (
                                                        <p className="text-sm font-medium text-olive-600 italic mt-1 border-l-2 border-olive-300 pl-3">
                                                            "{fb.detailed_remarks}"
                                                        </p>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-6 shrink-0">
                                                    <div className="text-center">
                                                        <div className={cn(
                                                            "text-3xl font-black",
                                                            fb.overall_rating >= 8 ? 'text-emerald-600' : fb.overall_rating >= 5 ? 'text-amber-600' : 'text-rose-600'
                                                        )}>{fb.overall_rating?.toFixed(1)}</div>
                                                        <div className="text-[10px] uppercase tracking-widest text-olive-400 font-bold">Overall</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                                                {metrics.map((m) => {
                                                    const score = fb[m.key] ?? 0;
                                                    const colorClass = score >= 8 ? 'bg-emerald-50 border-emerald-100 text-emerald-600'
                                                        : score >= 5 ? 'bg-blue-50 border-blue-100 text-blue-600'
                                                            : 'bg-rose-50 border-rose-100 text-rose-600';
                                                    return (
                                                        <div key={m.key} className={cn('p-2 rounded-xl border-2 text-center', colorClass)}>
                                                            <div className="text-xl font-black">{score}</div>
                                                            <div className="text-[9px] uppercase tracking-wider font-bold mt-1 leading-tight">{m.label}</div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    );
                                })}
                            </CardContent>
                        </Card>
                    )}

                    {/* Performance Chart */}
                    <Card className="neon-card overflow-hidden">
                        <CardHeader className="bg-olive-50 border-b border-olive-100">
                            <CardTitle className="text-3xl font-bold tracking-tight text-olive-900">Performance Projection</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[400px] w-full mt-6">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={[
                                    { name: 'Sem 1', val: 7.2 },
                                    { name: 'Sem 2', val: 7.8 },
                                    { name: 'Sem 3', val: 7.5 },
                                    { name: 'Sem 4', val: 8.2 },
                                    { name: 'Sem 5', val: 8.7 },
                                ]}>
                                    <defs>
                                        <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#818cf8" stopOpacity={0.4} />
                                            <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                                    <YAxis domain={[0, 10]} axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                                    <Tooltip contentStyle={{ backgroundColor: 'white', border: '2px solid #E5E7EB', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }} />
                                    <Area type="monotone" dataKey="val" stroke="#4D7C0F" strokeWidth={3} fill="url(#colorVal)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>
                <div className="w-full lg:w-[30vw] space-y-16">
                    <Card className="neon-card p-1 sticky top-40 border-[4px] border-olive-200 bg-white rounded-[2rem] shadow-lg overflow-hidden">
                        <div className="space-y-6">
                            <div className="bg-olive-50 p-6 border-b-[4px] border-olive-200">
                                <div className="flex items-center gap-4">
                                    <div className="h-14 w-14 shrink-0 rounded-xl bg-white border-2 border-olive-100 flex items-center justify-center shadow-sm">
                                        <BrainCircuit className="h-7 w-7 shrink-0 text-olive-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black tracking-tight text-olive-900 uppercase">AI Engine</h3>
                                        <p className="text-xs font-bold text-olive-500 uppercase tracking-widest mt-1">Navigator Node</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 px-6 pt-2">
                                <div className="bg-olive-50/50 p-5 rounded-2xl border-2 border-olive-100 group cursor-pointer hover:border-olive-300 hover:bg-white transition-all relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-olive-500/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
                                    <div className="flex items-center justify-between mb-3 relative z-10">
                                        <span className="flex items-center gap-3 text-xs font-bold uppercase text-olive-400 tracking-widest">
                                            <Sparkles className="h-4 w-4 shrink-0 text-amber-500" />
                                            Career Insight
                                        </span>
                                        <ChevronRight className="h-4 w-4 shrink-0 text-olive-300 group-hover:text-olive-600 transition-colors" />
                                    </div>
                                    <div className="text-sm font-semibold text-olive-900 leading-relaxed relative z-10">
                                        {(() => {
                                            const suggestions = student?.ai_scores?.career_suggestions;
                                            if (!suggestions) return <span className="text-olive-400 font-normal">Waiting for faculty feedback to generate career roadmap...</span>;
                                            try {
                                                const parsed = JSON.parse(suggestions);
                                                const primaryRole = parsed.primary_path || (Array.isArray(parsed) && typeof parsed[0] === 'object' ? parsed[0].role : parsed[0]) || "Standard Path";
                                                return (
                                                    <div className="space-y-1 mt-2">
                                                        <p className="text-olive-600 text-xl font-black">{primaryRole}</p>
                                                        <p className="text-xs text-olive-500 font-bold uppercase">Potential: <span className="text-olive-900">{parsed.growth_potential || "High"}</span></p>
                                                    </div>
                                                );
                                            } catch (e) {
                                                return suggestions;
                                            }
                                        })()}
                                    </div>
                                </div>

                                <div className="bg-olive-50/50 p-5 rounded-2xl border-2 border-olive-100 group cursor-pointer hover:border-blue-300 hover:bg-white transition-all relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
                                    <span className="flex items-center gap-3 text-xs font-bold uppercase text-olive-400 tracking-widest mb-3 relative z-10">
                                        <ArrowUpRight className="h-4 w-4 shrink-0 text-blue-500" />
                                        Recommended Skills
                                    </span>
                                    <div className="relative z-10">
                                        {(() => {
                                            const courses = student?.ai_scores?.recommended_courses;
                                            if (!courses) return <span className="text-sm text-olive-400 font-normal">Focus on building foundational projects in your core department subjects.</span>;
                                            try {
                                                const parsed = JSON.parse(courses);
                                                const strong = parsed.strong || [];
                                                return (
                                                    <div className="flex flex-wrap gap-2 mt-2">
                                                        {strong.slice(0, 3).map((s: string, i: number) => (
                                                            <span key={i} className="text-[10px] font-black bg-blue-100 text-blue-600 px-3 py-1.5 rounded-lg border border-blue-200 uppercase tracking-widest">{s}</span>
                                                        ))}
                                                    </div>
                                                );
                                            } catch (e) {
                                                return <span className="text-sm text-olive-900">{courses}</span>;
                                            }
                                        })()}
                                    </div>
                                </div>
                            </div>

                            <div className="py-6 border-t border-olive-100 px-6">
                                <h4 className="text-xs font-extrabold uppercase tracking-widest text-olive-400 mb-4">Faculty Insights</h4>
                                <div className="space-y-4">
                                    {student?.feedback?.length > 0 ? (
                                        student.feedback.slice(0, 2).map((fb: any) => (
                                            <div key={fb.id} className="text-sm font-medium leading-relaxed italic text-olive-500 border-l-4 border-olive-200 pl-4 py-1">
                                                "{fb.detailed_remarks?.substring(0, 80)}..."
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-sm font-medium text-olive-300 italic">No feedback entries yet.</p>
                                    )}
                                </div>
                            </div>

                            <div className="p-6 pt-0">
                                <Button className="w-full bg-olive-600 hover:bg-olive-700 text-white shadow-md font-black h-14 rounded-2xl flex items-center justify-center gap-3 transition-all border-none uppercase tracking-widest text-sm">
                                    <MessageSquare className="h-5 w-5 shrink-0" />
                                    Launch AI Interface
                                </Button>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>

            {/* Reschedule Modal */}
            {showReschedule && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-olive-900/40 backdrop-blur-md p-14">
                    <Card className="w-full max-w-md bg-white border-[4px] border-olive-200 rounded-[2rem] shadow-2xl p-4">
                        <CardHeader>
                            <CardTitle className="text-2xl font-black text-olive-900 uppercase">Reschedule Task</CardTitle>
                            <CardDescription className="text-olive-500 font-bold">Select a new date for this task</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <input
                                type="date"
                                className="w-full bg-white border border-olive-300 rounded-xl h-12 px-5 text-olive-900 focus:outline-none focus:border-sage-500"
                                value={rescheduleDate}
                                onChange={(e) => setRescheduleDate(e.target.value)}
                            />
                            <div className="flex gap-40">
                                <Button
                                    onClick={() => setShowReschedule(null)}
                                    variant="outline"
                                    className="flex-1 border-2 border-olive-100 text-olive-600 hover:bg-olive-50 rounded-xl h-12 font-bold uppercase transition-all"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={() => handleRescheduleTodo()}
                                    className="flex-1 bg-olive-600 hover:bg-olive-700 text-white rounded-xl h-12 font-bold uppercase shadow-md transition-all border-none"
                                >
                                    Save Date
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </main>
    )
}

function StatCard({ title, value, subValue, icon: Icon, color = "text-olive-900", iconColor = "text-olive-600" }: any) {
    return (
        <Card className="neon-card relative overflow-hidden group bg-white border-2 border-olive-100 shadow-sm rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-olive-50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 pt-6 px-6">
                <CardTitle className="text-xs font-bold tracking-widest text-olive-400 uppercase">{title}</CardTitle>
                <div className="h-12 w-12 shrink-0 rounded-xl bg-olive-50 border border-olive-100 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-500">
                    <Icon className={cn("h-6 w-6", iconColor)} />
                </div>
            </CardHeader>
            <CardContent className="px-6 pb-8">
                <div className={cn("text-5xl font-black tracking-normal mb-1 font-sans", color)}>{value}</div>
                {subValue && <p className="text-[10px] text-olive-400 font-bold uppercase tracking-widest opacity-80">{subValue}</p>}
            </CardContent>
        </Card>
    )
}
