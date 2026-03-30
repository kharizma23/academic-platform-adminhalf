"use client";

import React from "react";
import Link from "next/link";
import { 
    Search, 
    RefreshCw, 
    ArrowUpRight, 
    Trash2,
    Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface AdministrativeSearchProps {
    userType: 'student' | 'staff';
    setUserType: (type: 'student' | 'staff') => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    isSearching: boolean;
    searchResults: any[];
    handleDeleteUser: (id: string) => void;
    setIsAddStudentOpen: (open: boolean) => void;
    setIsAddStaffOpen: (open: boolean) => void;
}

const AdministrativeSearch: React.FC<AdministrativeSearchProps> = ({
    userType,
    setUserType,
    searchQuery,
    setSearchQuery,
    isSearching,
    searchResults,
    handleDeleteUser,
    setIsAddStudentOpen,
    setIsAddStaffOpen
}) => {
    return (
        <div className="lg:col-span-12">
            <Card className="overflow-hidden rounded-[4.5rem] border-4 border-olive-100 bg-white shadow-[0_40px_80px_rgba(85,107,47,0.1)]">
                <div className="border-b-4 border-olive-100 bg-olive-50 p-16 lg:p-24">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
                        <div>
                            <h2 className="text-6xl font-[900] text-olive-950 tracking-tight uppercase leading-none">Administrative Records</h2>
                            <p className="text-2xl font-bold text-olive-400 mt-6 max-w-2xl">Secure access to encrypted institutional data repositories for students and academic staff.</p>
                        </div>
                        <div className="flex items-center bg-white p-4 rounded-[2.5rem] border-4 border-olive-100 shadow-xl">
                            <button
                                onClick={() => setUserType('student')}
                                className={cn(
                                    "px-10 py-5 text-xl font-black rounded-[2rem] transition-all uppercase tracking-widest",
                                    userType === 'student' ? "bg-olive-600 text-white shadow-xl" : "text-olive-400 hover:text-olive-600 hover:bg-olive-50"
                                )}
                            >
                                Students
                            </button>
                            <button
                                onClick={() => setUserType('staff')}
                                className={cn(
                                    "px-10 py-5 text-xl font-black rounded-[2rem] transition-all uppercase tracking-widest",
                                    userType === 'staff' ? "bg-olive-600 text-white shadow-xl" : "text-olive-400 hover:text-olive-600 hover:bg-olive-50"
                                )}
                            >
                                Faculty
                            </button>
                        </div>
                        <Button
                            onClick={() => userType === 'student' ? setIsAddStudentOpen(true) : setIsAddStaffOpen(true)}
                            className="bg-olive-600 hover:bg-olive-800 text-white h-24 text-xl font-black px-16 rounded-[2.5rem] transition-all border-4 border-olive-700 shadow-xl"
                        >
                            Add {userType === 'student' ? 'Student' : 'Faculty'}
                        </Button>
                    </div>
                </div>

                <div className="p-16 lg:p-24 space-y-16">
                    <div className="relative">
                        <div className="relative flex items-center bg-olive-50 border-4 border-olive-100 rounded-[3rem] px-10 h-28 w-full shadow-inner focus-within:border-olive-600 transition-all">
                            <Search className="h-12 w-12 text-olive-400 shrink-0" />
                            <input
                                type="text"
                                placeholder={`Query ${userType} databases...`}
                                className="w-full h-full bg-transparent pl-8 border-none font-black text-olive-950 placeholder:text-olive-200 focus:ring-0 outline-none text-3xl uppercase tracking-tighter"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            {isSearching && <RefreshCw className="h-10 w-10 text-olive-600 animate-spin shrink-0" />}
                        </div>
                    </div>

                    <div className="space-y-8">
                        {isSearching ? (
                            <div className="text-center py-32">
                                <Loader2 className="h-24 w-24 text-olive-400 animate-spin mx-auto mb-8" />
                                <p className="font-black text-olive-300 text-3xl uppercase tracking-[0.3em]">Accessing Secure Records...</p>
                            </div>
                        ) : searchResults.length > 0 ? (
                            <div className="grid grid-cols-1 gap-8">
                                {searchResults.map((user) => (
                                    <div key={user.id} className="flex flex-col md:flex-row md:items-center justify-between p-12 rounded-[3.5rem] border-4 border-olive-50 bg-white hover:bg-olive-50 hover:border-olive-100 transition-all group shadow-sm hover:shadow-2xl">
                                        <div className="flex items-center gap-12">
                                            <div className="h-32 w-32 shrink-0 rounded-[2rem] bg-olive-50 flex items-center justify-center text-olive-600 font-black text-5xl border-4 border-olive-100 shadow-sm group-hover:bg-white">
                                                {(user.name || user.full_name || '?')[0]}
                                            </div>
                                            <div>
                                                <p className="font-black text-olive-950 text-4xl tracking-tight uppercase">
                                                    {user.name || user.full_name}
                                                </p>
                                                <div className="flex items-center gap-8 mt-4">
                                                    <span className="text-lg font-black text-olive-400 uppercase tracking-widest bg-olive-50 px-6 py-2 rounded-full border-2 border-olive-100">
                                                        ID: {userType === 'student' ? (user.roll_number || 'N/A') : (user.staff_id || 'N/A')}
                                                    </span>
                                                    <span className="text-lg font-black text-emerald-600 bg-emerald-50 px-6 py-2 rounded-full border-2 border-emerald-100">
                                                        {user.department || 'GENERAL'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-8 mt-10 md:mt-0">
                                            <Link href={`/admin/${userType === 'student' ? 'students' : 'staff'}/${user.id}`}>
                                                <Button variant="outline" className="h-20 w-20 rounded-[1.5rem] border-4 border-olive-100 bg-white hover:bg-olive-600 hover:text-white transition-all text-olive-400 p-0 shadow-lg">
                                                    <ArrowUpRight className="h-10 w-10" />
                                                </Button>
                                            </Link>
                                            <Button
                                                variant="outline"
                                                onClick={() => handleDeleteUser(user.id)}
                                                className="h-20 w-20 rounded-[1.5rem] border-4 border-rose-100 bg-rose-50 hover:bg-rose-600 hover:text-white transition-all text-rose-400 p-0 shadow-lg"
                                            >
                                                <Trash2 className="h-10 w-10" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-32 rounded-[4rem] border-8 border-dashed border-olive-50 bg-olive-50/20">
                                <h3 className="text-3xl font-black text-olive-200 uppercase tracking-[0.2em] mb-4">
                                    {searchQuery ? "No Matches Identified" : "Database Standby"}
                                </h3>
                                <p className="text-xl font-bold text-olive-100">Synchronizing with central institutional core...</p>
                            </div>
                        )}
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default AdministrativeSearch;
