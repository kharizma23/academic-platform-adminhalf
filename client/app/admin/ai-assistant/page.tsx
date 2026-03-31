"use client";

import React from "react";
import AIAssistant from "@/components/admin/AIAssistant";
import { Sidebar } from "@/components/admin/Sidebar"; // Assuming Sidebar exists
import { Navbar } from "@/components/admin/Navbar"; // Assuming Navbar exists

export default function AIAssistantPage() {
  return (
    <div className="flex bg-slate-950 min-h-screen">
      {/* Assuming consistent layout with other admin pages */}
      <div className="flex-1 p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-black text-white tracking-tight">AI Academic Center</h1>
            <p className="text-slate-400 text-lg font-medium">Your intelligent partner for automated paper generation and feedback.</p>
          </div>
          
          <AIAssistant />
        </div>
      </div>
    </div>
  );
}
