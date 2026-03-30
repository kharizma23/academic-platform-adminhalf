"use client";
import React, { useState } from "react";
import { AlertTriangle, Bell, ShieldAlert, TrendingDown, UserCheck, X } from "lucide-react";
import { assignIntervention } from "@/lib/api-faculty";

interface Alert {
  type: string;
  severity: string;
  faculty_id: string;
  faculty_name: string;
  department: string;
  message: string;
  metric: string;
  value: number;
}

interface Props {
  alerts: Alert[];
  onSelectFaculty: (id: string) => void;
}

const severityConfig: Record<string, { bg: string; border: string; badge: string; icon: any }> = {
  high: { bg: "bg-red-50", border: "border-red-200", badge: "bg-red-600 text-white", icon: ShieldAlert },
  medium: { bg: "bg-amber-50", border: "border-amber-200", badge: "bg-amber-500 text-white", icon: AlertTriangle },
  low: { bg: "bg-blue-50", border: "border-blue-200", badge: "bg-blue-500 text-white", icon: Bell },
};

const typeLabel: Record<string, string> = {
  low_performance: "Low Performance",
  low_consistency: "Low Consistency",
  negative_feedback: "Negative Feedback",
};

export default function FacultyAlerts({ alerts, onSelectFaculty }: Props) {
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const [intervening, setIntervening] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [intType, setIntType] = useState("Training");
  const [success, setSuccess] = useState<string | null>(null);

  const visible = alerts.filter(a => !dismissed.has(`${a.faculty_id}-${a.type}`));
  const highCount = visible.filter(a => a.severity === "high").length;
  const medCount = visible.filter(a => a.severity === "medium").length;

  const handleIntervene = async (alert: Alert) => {
    try {
      await assignIntervention({ faculty_id: alert.faculty_id, type: intType, description: description || `Auto-assigned due to: ${alert.message}` });
      setSuccess(`Intervention assigned for ${alert.faculty_name}`);
      setIntervening(null);
      setTimeout(() => setSuccess(null), 3000);
    } catch {
      alert2("Failed to assign intervention.");
    }
  };

  function alert2(msg: string) { window.alert(msg); }

  return (
    <div className="space-y-6">
      {/* Summary Bar */}
      <div className="bg-[#1F2937] text-white rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <Bell className="h-8 w-8 text-[#4D7C0F]" />
          <div>
            <h2 className="text-xl font-black uppercase tracking-widest">Faculty Alert Center</h2>
            <p className="text-sm text-gray-400 font-bold">{visible.length} active alerts require attention</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="text-center px-5 py-3 bg-red-600/20 border border-red-500/30 rounded-xl">
            <p className="text-2xl font-black text-red-400">{highCount}</p>
            <p className="text-[9px] font-black uppercase text-red-400">Critical</p>
          </div>
          <div className="text-center px-5 py-3 bg-amber-500/20 border border-amber-500/30 rounded-xl">
            <p className="text-2xl font-black text-amber-400">{medCount}</p>
            <p className="text-[9px] font-black uppercase text-amber-400">Warning</p>
          </div>
        </div>
      </div>

      {success && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3">
          <UserCheck className="h-5 w-5 text-emerald-600" />
          <span className="font-bold text-emerald-700">{success}</span>
        </div>
      )}

      {/* Alert List */}
      {visible.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-16 text-center">
          <UserCheck className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
          <p className="text-xl font-black text-gray-700">No Active Alerts</p>
          <p className="text-gray-400 font-bold mt-2">All faculty members are performing within acceptable thresholds.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map((alert, i) => {
            const cfg = severityConfig[alert.severity] ?? severityConfig.low;
            const Icon = cfg.icon;
            return (
              <div key={i} className={`${cfg.bg} border ${cfg.border} rounded-xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all hover:shadow-md`}>
                <div className="flex items-center gap-4">
                  <div className={`p-2.5 rounded-xl ${cfg.badge}`}><Icon size={18} /></div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-black text-gray-800">{alert.faculty_name}</p>
                      <span className={`text-[9px] px-2 py-0.5 rounded-full font-black uppercase ${cfg.badge}`}>{alert.severity}</span>
                      <span className="text-[9px] px-2 py-0.5 rounded-full font-black uppercase bg-gray-200 text-gray-600">{typeLabel[alert.type] ?? alert.type}</span>
                    </div>
                    <p className="text-sm text-gray-600 font-bold mt-0.5">{alert.message}</p>
                    <p className="text-xs text-gray-400 font-bold">{alert.department} · {alert.metric}: <span className="text-gray-700">{alert.value}</span></p>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => onSelectFaculty(alert.faculty_id)}
                    className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs font-black text-gray-600 hover:bg-gray-50 transition-all uppercase tracking-wide"
                  >View Profile</button>
                  <button
                    onClick={() => { setIntervening(alert.faculty_id); setDescription(""); }}
                    className="px-3 py-2 bg-[#4D7C0F] text-white rounded-lg text-xs font-black hover:bg-[#3d6b0a] transition-all uppercase tracking-wide"
                  >Intervene</button>
                  <button
                    onClick={() => setDismissed(prev => new Set([...prev, `${alert.faculty_id}-${alert.type}`]))}
                    className="p-2 bg-white border border-gray-200 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all"
                  ><X size={14} /></button>
                </div>

                {/* Intervention inline form */}
                {intervening === alert.faculty_id && (
                  <div className="w-full mt-2 bg-white border border-gray-200 rounded-xl p-4 space-y-3">
                    <div className="flex gap-3">
                      {["Training", "Mentoring"].map(t => (
                        <button key={t} onClick={() => setIntType(t)}
                          className={`flex-1 py-2 rounded-lg text-sm font-black uppercase border-2 transition-all ${intType === t ? "bg-red-600 text-white border-red-600" : "bg-white border-gray-200 text-gray-500 hover:border-red-400"}`}
                        >{t}</button>
                      ))}
                    </div>
                    <textarea
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      placeholder="Describe intervention plan..."
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm font-bold min-h-[80px] outline-none focus:border-[#4D7C0F] transition-all"
                    />
                    <div className="flex gap-2">
                      <button onClick={() => setIntervening(null)} className="flex-1 border border-gray-200 py-2 rounded-xl text-sm font-black text-gray-500 hover:bg-gray-50">Cancel</button>
                      <button onClick={() => handleIntervene(alert)} className="flex-1 bg-[#1F2937] text-white py-2 rounded-xl text-sm font-black hover:bg-black">Deploy</button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
