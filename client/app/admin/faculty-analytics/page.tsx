"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Activity } from "lucide-react";
import FacultyOverview from "@/components/admin/faculty/FacultyOverview";
import FacultyTable from "@/components/admin/faculty/FacultyTable";
import FacultyAlerts from "@/components/admin/faculty/FacultyAlerts";
import FacultyComparison from "@/components/admin/faculty/FacultyComparison";
import RiskContribution from "@/components/admin/faculty/RiskContribution";
import FacultyDetailView from "@/components/admin/faculty/FacultyDetailView";
import {
  fetchFacultyOverview, fetchFacultyList, fetchFacultyLeaderboard,
  fetchFacultyInsights, fetchFacultyAlerts, fetchFacultyRiskContribution
} from "@/lib/api-faculty";

type TabId = "overview" | "directory" | "alerts" | "risk" | "comparison";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "directory", label: "Faculty List" },
  { id: "alerts", label: "Alerts" },
  { id: "risk", label: "Risk Contribution" },
  { id: "comparison", label: "Compare" },
];

export default function FacultyAnalyticsPage() {
  const [tab, setTab] = useState<TabId>("overview");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [overview, setOverview] = useState<any>(null);
  const [facultyList, setFacultyList] = useState<any[]>([]);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [insights, setInsights] = useState<string[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [riskData, setRiskData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [ov, list, leader, ins] = await Promise.all([
          fetchFacultyOverview(), fetchFacultyList(),
          fetchFacultyLeaderboard(), fetchFacultyInsights()
        ]);
        setOverview(ov);
        setFacultyList(Array.isArray(list) ? list : []);
        setLeaderboard(Array.isArray(leader) ? leader : []);
        setInsights(Array.isArray(ins) ? ins : []);
        try {
          const [al, rk] = await Promise.all([fetchFacultyAlerts(), fetchFacultyRiskContribution()]);
          setAlerts(Array.isArray(al) ? al : []);
          setRiskData(Array.isArray(rk) ? rk : []);
        } catch { /* non-critical */ }
      } catch {
        setError("Flask backend not reachable. Run: cd flask_backend && python app.py");
      }
      setLoading(false);
    })();
  }, []);

  if (selectedId) {
    return (
      <div className="min-h-screen bg-[#F8FAF5] p-8">
        <FacultyDetailView facultyId={selectedId} onBack={() => setSelectedId(null)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF5] pb-16">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-4">
          <Link href="/admin" className="p-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors">
            <ArrowLeft className="h-5 w-5 text-gray-700" />
          </Link>
          <div>
            <h1 className="text-lg font-black uppercase tracking-tight text-gray-900">Faculty Analytics</h1>
            <p className="text-xs text-[#4D7C0F] font-bold uppercase tracking-widest flex items-center gap-1">
              <Activity size={11} /> Advanced Pedagogy Intelligence
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                tab === t.id ? "bg-[#4D7C0F] text-white shadow-md" : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-8">
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 font-bold text-sm">{error}</div>
        )}

        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#4D7C0F]" />
          </div>
        ) : (
          <>
            {tab === "overview" && <FacultyOverview overview={overview} leaderboard={leaderboard} insights={insights} />}
            {tab === "directory" && <FacultyTable facultyList={facultyList} onSelectFaculty={setSelectedId} />}
            {tab === "alerts" && <FacultyAlerts alerts={alerts} onSelectFaculty={setSelectedId} />}
            {tab === "risk" && <RiskContribution riskData={riskData} onSelectFaculty={setSelectedId} />}
            {tab === "comparison" && <FacultyComparison facultyList={facultyList} />}
          </>
        )}
      </div>
    </div>
  );
}
