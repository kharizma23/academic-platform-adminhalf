"use client"

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ShieldCheck, Users, BookOpen, ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#FAFAF5] overflow-hidden flex flex-col items-center justify-center p-6 md:p-12 selection:bg-olive-500/30">
      {/* Dynamic Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-olive-100/30 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-sage-100/30 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center gap-12 py-12 my-auto">
        {/* Institutional Branding */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center text-center w-full px-4 space-y-4"
        >
          <div className="space-y-4 w-full">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-olive-900 tracking-tight uppercase leading-none drop-shadow-md">
              INSTITUTIONAL <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-olive-600 via-sage-600 to-olive-700">INTELLIGENCE</span>
            </h1>
            <p className="text-xs md:text-sm lg:text-base font-black text-olive-400 uppercase tracking-[0.8em] animate-pulse">Neural Role Access Gateway</p>
          </div>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 lg:gap-8 w-full max-w-6xl mx-auto px-4">
          <RoleItem
            href="/login?role=admin"
            title="ADMIN"
            subtitle="Central Command & Intelligence"
            icon={ShieldCheck}
            gradient="from-olive-100 via-olive-50 to-white"
            delay={0.1}
          />

          <RoleItem
            href="/login?role=faculty"
            title="FACULTY"
            subtitle="Academic Node Oversight"
            icon={Users}
            gradient="from-sage-100 via-sage-50 to-white"
            delay={0.2}
          />

          <RoleItem
            href="/login?role=student"
            title="STUDENT"
            subtitle="Knowledge Engine Base"
            icon={BookOpen}
            gradient="from-olive-50 via-white to-sage-50"
            delay={0.3}
          />
        </div>

        <div className="mt-12 flex flex-col items-center gap-6">
          <div className="h-1 w-24 bg-olive-200/50" />
          <p className="text-[10px] md:text-xs font-black text-olive-200 uppercase tracking-[0.5em] hover:text-olive-300 transition-all duration-1000 cursor-default">CORE ARCHITECTURE v7.0.0_STABLE</p>
        </div>
      </div>
    </main>
  );
}

function RoleItem({ href, title, subtitle, icon: Icon, gradient, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="flex-1 cursor-pointer min-w-0"
    >
      <Link href={href} className="group relative block h-full w-full mx-auto">
        <div className="bg-white/80 backdrop-blur-md shadow-xl relative overflow-hidden group-hover:border-olive-600/50 transition-all duration-500 h-full min-h-[300px] md:min-h-[400px] flex flex-col justify-end p-8 lg:p-10 z-10 border-2 border-olive-100 rounded-[2rem]">

          {/* Card Visual Background Gradient */}
          <div className={cn("absolute inset-0 bg-gradient-to-br opacity-40 group-hover:opacity-60 transition-opacity duration-700 z-0", gradient)}>
            <div className="absolute inset-0 bg-white/20 group-hover:bg-white/5 transition-colors duration-700" />
          </div>

          {/* Large Background Icon */}
          <div className="absolute top-6 right-6 z-0 opacity-10 group-hover:opacity-25 group-hover:scale-110 transition-all duration-1000 text-olive-600 pointer-events-none">
            <Icon className="w-40 h-40 md:w-56 md:h-56" strokeWidth={0.25} />
          </div>

          {/* Card Content */}
          <div className="relative z-10 space-y-6 w-full">
            <div className="h-16 w-16 md:h-20 md:w-20 bg-white rounded-2xl flex items-center justify-center border-2 border-olive-100 mb-6 group-hover:bg-olive-600 transition-all duration-500 shadow-lg shrink-0">
              <Icon className="text-olive-600 group-hover:text-white h-8 w-8 md:h-10 md:w-10" strokeWidth={2.5} />
            </div>

            <div className="w-full">
              <h2 className="text-3xl md:text-5xl font-black text-olive-900 tracking-tight uppercase group-hover:text-olive-700 transition-colors leading-none">{title}</h2>
              <p className="text-[10px] md:text-xs font-bold text-olive-600 uppercase tracking-widest mt-2">{subtitle}</p>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <div className="h-1 w-12 bg-olive-600 group-hover:w-20 transition-all duration-500" />
              <ChevronRight className="text-olive-600 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-500 h-6 w-6" strokeWidth={3} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
