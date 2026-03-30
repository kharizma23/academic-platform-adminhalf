"use client";

import React, { useState, useEffect } from "react";
import { Activity, LayoutGrid, Users, Bell, ShieldAlert, GitCompare, RefreshCw } from "lucide-react";
import FacultyOverview from "./faculty/FacultyOverview";
import FacultyTable from "./faculty/FacultyTable";
import FacultyAlerts from "./faculty/FacultyAlerts";
import FacultyComparison from "./faculty/FacultyComparison";
import RiskContribution from "./faculty/RiskContribution";
import FacultyDetailView from "./faculty/FacultyDetailView";
import {
  fetchFacultyOverview,
  fetchFacultyList,
  fetchFacultyLeaderboard,
  fetchFacultyInsights,
  fetchFacultyAlerts,
  fetchFacultyRiskContribution,
} from "@/lib/api-faculty";

type TabId = "overview" | "directory" | "alerts" | "comparison" | "risk";

const tabs: { id: TabId; label: string; icon: any }[] = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "directory", label: "Faculty List", icon: Users },
  { id: "alerts", label: "Alerts", icon: Bell },
  { id: "risk", label: "Risk Contribution", icon: ShieldAlert },
  { id: "comparison", label: "Compare", icon: GitCompare },
];

export default function FacultyAnalyticsTab() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [selectedFacultyId, setSelectedFacultyId] = useState<string | null>(null);

  const [overview, setOverview] = useState<any>(null);
  const [facultyList, setFacultyList] = useState<any[]>([]);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [insights, setInsights] = useState<string[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [riskData, setRiskData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [ov, list, leader, ins] = await Promise.all([
        fetchFacultyOverview(),
        fetchFacultyList(),
        fetchFacultyLeaderboard(),
        fetchFacultyInsights(),
      ]);
      setOverview(ov);
      setFacultyList(Array.isArray(list) ? list : []);
      setLeaderboard(Array.isArray(leader) ? leader : []);
      setInsights(Array.isArray(ins) ? ins : []);

      // Load supplementary data
      try {
        const [alertsData, riskRes] = await Promise.all([
          fetchFacultyAlerts(),
          fetchFacultyRiskContribution(),
        ]);
        setAlerts(Array.isArray(alertsData) ? alertsData : []);
        setRiskData(Array.isArray(riskRes) ? riskRes : []);
      } catch {
        // Non-critical, continue
      }
    } catch (err) {
      setError("Institutional Intelligence Node Disconnected. Ensure API service is operational on port 8000.");
    }
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  // If a faculty is selected, show detail view regardless of tab
  if (selectedFacultyId) {
    return (
      <FacultyDetailView
        facultyId={selectedFacultyId}
        onBack={() => setSelectedFacultyId(null)}
      />
    );
  }

  return (
    <div className="space-y-6 pb-12 text-[#1F2937]">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-gray-900 uppercase">
            Faculty Analytics
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-bold uppercase tracking-widest flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#4D7C0F]" />
            Advanced Pedagogy & Performance Intelligence Engine
          </p>
        </div>
        <button
          onClick={loadData}
          disabled={loading}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#4D7C0F] text-white rounded-xl font-black uppercase text-sm tracking-widest hover:bg-[#3d6b0a] transition-all disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          {loading ? "Loading..." : "Refresh Data"}
        </button>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 font-bold text-sm flex items-center gap-3">
          <ShieldAlert className="h-5 w-5 shrink-0" />
          {error}
        </div>
      )}

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2 bg-gray-100 p-1.5 rounded-2xl">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const badgeCount = tab.id === "alerts" ? alerts.filter(a => !a.dismissed).length : null;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black uppercase tracking-wider transition-all relative ${
                activeTab === tab.id
                  ? "bg-white text-[#4D7C0F] shadow-md border border-[#4D7C0F]/20"
                  : "text-gray-500 hover:text-gray-800 hover:bg-white/50"
              }`}
            >
              <Icon size={15} />
              {tab.label}
              {badgeCount !== null && badgeCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center">
                  {badgeCount > 9 ? "9+" : badgeCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Loading Spinner */}
      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#4D7C0F]" />
        </div>
      ) : (
        <>
          {activeTab === "overview" && (
            <FacultyOverview
              overview={overview}
              leaderboard={leaderboard}
              insights={insights}
            />
          )}
          {activeTab === "directory" && (
            <FacultyTable
              facultyList={facultyList}
              onSelectFaculty={setSelectedFacultyId}
            />
          )}
          {activeTab === "alerts" && (
            <FacultyAlerts
              alerts={alerts}
              onSelectFaculty={setSelectedFacultyId}
            />
          )}
          {activeTab === "risk" && (
            <RiskContribution
              riskData={riskData}
              onSelectFaculty={setSelectedFacultyId}
            />
          )}
          {activeTab === "comparison" && (
            <FacultyComparison facultyList={facultyList} />
          )}
        </>
      )}
    </div>
  );
}
