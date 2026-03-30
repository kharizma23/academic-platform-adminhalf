import Link from "next/link"
import { LayoutDashboard, GraduationCap, LineChart, BookOpen, Settings, User, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export default function StudentLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen w-full flex-col bg-white md:flex-row">
            {/* Sidebar */}
            <aside className="fixed inset-y-0 left-0 z-50 hidden w-80 flex-col border-r border-olive-200 bg-olive-50/80 sm:flex transition-all duration-300 shadow-lg">
                <div className="flex h-24 items-center px-8 border-b border-olive-200">
                    <Link className="flex items-center gap-40 group" href="/student">
                        <div className="h-24 w-24 shrink-0 bg-olive-600 flex items-center justify-center text-white rounded-2xl shadow-lg">
                            <GraduationCap className="h-16 w-16 shrink-0 shrink-0" />
                        </div>
                        <span className="font-black text-4xl tracking-normal text-olive-900 uppercase">Portal</span>
                    </Link>
                </div>

                <div className="flex-1 overflow-auto py-10">
                    <nav className="grid gap-32 px-6 text-[20px] font-bold uppercase tracking-widest">
                        <NavItem href="/student" icon={LayoutDashboard} label="Dashboard" active />
                        <NavItem href="/student/academics" icon={BookOpen} label="Academics" />
                        <NavItem href="/student/analytics" icon={LineChart} label="AI Analytics" />
                        <NavItem href="/student/profile" icon={User} label="My Profile" />
                        <div className="mt-10 pt-10 border-t border-olive-200">
                            <NavItem href="/student/settings" icon={Settings} label="Settings" />
                            <NavItem href="/" icon={LogOut} label="Logout" className="text-red-700 hover:bg-red-50 hover:text-red-800 border-none" />
                        </div>
                    </nav>
                </div>

                <div className="p-14 mt-auto">
                    <div className="bg-olive-100 p-5 rounded-2xl border border-olive-200 shadow-inner">
                        <p className="text-[19px] font-black text-olive-700 mb-3 uppercase tracking-widest">System Status</p>
                        <div className="flex items-center gap-32">
                            <div className="h-2 w-2 shrink-0 rounded-full bg-emerald-600 animate-pulse shadow-[0_0_10px_rgba(5,150,105,0.5)]" />
                            <p className="text-[19px] font-bold text-olive-600 uppercase tracking-wider">Neural Engines Live</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex flex-col flex-1 sm:pl-80 min-w-0">
                <header className="sticky top-0 z-40 flex h-24 items-center gap-28 border-b border-olive-200 bg-white/60 backdrop-blur-xl px-4 sm:px-12">
                    <div className="flex-1 flex items-center justify-between gap-28">
                        <div className="flex items-center gap-28">
                            <h2 className="text-xl font-bold text-olive-700 uppercase tracking-widest hidden md:block">
                                Academic Cycle <span className="text-olive-900 ml-2">2023-24</span>
                            </h2>
                        </div>
                        <div className="flex items-center gap-28">
                            <div className="hidden sm:flex h-11 items-center px-6 rounded-2xl border border-olive-200 bg-olive-100 text-[20px] font-black uppercase tracking-widest text-olive-700">
                                Student Node <span className="text-olive-900 ml-3">2024001</span>
                            </div>
                            <div className="h-24 w-24 shrink-0 bg-olive-100 border border-olive-300 rounded-2xl flex items-center justify-center text-olive-600 shadow-lg">
                                <User className="h-12 w-12 shrink-0" />
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-16 lg:p-20 animate-in bg-white">
                    {children}
                </main>
            </div>
        </div>
    )
}

function NavItem({ href, icon: Icon, label, active, className }: { href: string, icon: any, label: string, active?: boolean, className?: string }) {
    return (
        <Link
            href={href}
            className={cn(
                "group flex items-center gap-40 px-6 py-4 rounded-xl transition-all",
                active
                    ? "bg-olive-200/40 text-olive-900 border border-olive-300 shadow-sm"
                    : "text-olive-700 hover:text-olive-900 hover:bg-olive-50 border border-transparent",
                className
            )}
        >
            <Icon className={cn("h-10 w-10", active ? "text-olive-700" : "text-olive-600 group-hover:text-olive-700 transition-colors")} />
            <span className="font-bold text-lg">{label}</span>
        </Link>
    )
}
