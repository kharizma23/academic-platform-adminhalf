"use client"

import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, Users, BookOpen, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
 return (
 <main className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 md:p-12 font-sans selection:bg-blue-100 selection:text-blue-900">
 {/* Hero Section */}
 <div className="w-full flex flex-col items-center text-center mb-16 md:mb-24">
 <motion.div
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 1 }}
 className="space-y-16"
 >
 <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black text-[#0F172A]  leading-none uppercase drop-shadow-xl">
 INSTITUTIONAL <span className="text-[#2563EB]">INTELLIGENCE</span>
 </h1>
 <p className="text-xl md:text-3xl lg:text-5xl text-[#64748B] font-black tracking-[0.8em] uppercase opacity-50">
 Neural Role Access Gateway
 </p>
 </motion.div>
 </div>

 {/* Role Cards Layout */}
 <div className="flex flex-col md:flex-row justify-center items-center gap-16 lg:gap-24 w-full">
 <RoleCard
 href="/login?role=admin"
 title="Admin"
 description="Central command center for institutional management and system oversight."
 icon={ShieldCheck}
 delay={0.1}
 />

 <RoleCard
 href="/login?role=faculty"
 title="Faculty"
 description="Advanced academic suite for curriculum design and student performance analysis."
 icon={Users}
 delay={0.2}
 />

 <RoleCard
 href="/login?role=student"
 title="Student"
 description="Personalized mastery hub for real-time progress tracking and resource access."
 icon={BookOpen}
 delay={0.3}
 />
 </div>

 {/* Footer Branding */}
 <motion.div
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 transition={{ delay: 0.8, duration: 1 }}
 className="mt-48 md:mt-64 text-[#94A3B8] text-3xl font-black uppercase tracking-[1.2em] opacity-40"
 >
 Core Architecture v7.4.2_ULTRA_SYNC
 </motion.div>
 </main>
 );
}

function RoleCard({ href, title, description, icon: Icon, delay }: any) {
 return (
 <motion.div
 initial={{ opacity: 0, y: 30 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ delay, duration: 0.5 }}
 className="w-full md:w-[22rem] lg:w-[32rem] xl:w-[35rem]"
 >
 <Link href={href} className="group block h-full">
 <div className="relative bg-white aspect-square w-full rounded-[6rem] p-24 md:p-36 flex flex-col items-center text-center justify-center border-8 border-[#E2E8F0]/40 shadow-[0_30px_100px_rgb(0,0,0,0.08)] transition-all duration-700 hover:shadow-[0_80px_150px_rgba(37,99,235,0.2)] hover:-translate-y-10 group-hover:border-blue-400">
 
 <div className="w-28 h-28 md:w-40 md:h-40 lg:w-48 lg:h-48 bg-[#F8FAFC] rounded-[3rem] flex items-center justify-center mb-16 border-8 border-[#F1F5F9] transition-all duration-700 group-hover:bg-[#DBEAFE] group-hover:border-[#BFDBFE] group-hover:rotate-12 group-hover:scale-110">
 <Icon className="w-14 h-14 md:w-20 md:h-20 lg:w-24 lg:h-24 text-[#2563EB]" strokeWidth={2.5} />
 </div>

 <h2 className="text-4xl md:text-6xl lg:text-[5rem] font-black text-[#0F172A] mb-8  uppercase leading-[0.8] group-hover:text-[#2563EB] transition-colors">
 {title}
 </h2>
 
 <p className="text-lg md:text-xl lg:text-[1.5rem] font-black text-[#64748B] leading-[1.1] max-w-[600px] opacity-70 ">
 {description}
 </p>

 <div className="mt-24 flex items-center gap-10 text-[#2563EB] font-black text-3xl lg:text-4xl tracking-[0.6em] uppercase opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-10 group-hover:translate-y-0">
 ACCESS NODE <ArrowRight className="w-12 h-12 lg:w-16 lg:h-16" strokeWidth={5} />
 </div>
 </div>
 </Link>
 </motion.div>
 );
}
