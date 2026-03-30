"use client";

import React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import FacultyDetailView from "@/components/admin/faculty/FacultyDetailView";

export default function FacultyDetailPageStandalone() {
  const { id } = useParams();
  const router = useRouter();

  if (!id) return null;

  return (
    <div className="min-h-screen bg-[#F8FAF5] p-8">
      {/* Top Bar for standalone page navigation */}
      <div className="mb-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm"
        >
          <ArrowLeft size={18} />
          Back to Analytics
        </button>
      </div>

      <FacultyDetailView
        facultyId={id as string}
        onBack={() => router.push("/admin/faculty-analytics")}
      />
    </div>
  );
}
