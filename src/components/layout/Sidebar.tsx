import React, { useState, useEffect } from "react";
import { 
  LayoutDashboard, Users, TrendingUp, Calendar, 
  Settings, LogOut, ClipboardList, Target, 
  ChevronRight, ChevronLeft, Menu, X
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const menuGroups = [
  {
    label: "Asosiy",
    items: [
      { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
      { name: "Analitika", icon: TrendingUp, path: "/dashboard/analytics" },
    ],
  },
  {
    label: "Boshqaruv",
    items: [
      { name: "Sportchilar", icon: Users, path: "/dashboard/athletes" },
      { name: "Mashg'ulotlar", icon: Calendar, path: "/dashboard/training" },
      { name: "Natijalar", icon: Target, path: "/dashboard/results" },
      { name: "Hisobotlar", icon: ClipboardList, path: "/dashboard/reports" },
    ],
  },
];

const Sidebar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/auth");
  };

  // Sahifa o'zgarganda mobil menyuni yopish
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  return (
    <>
      {/* 📱 MOBILE HAMBURGER BUTTON */}
      {!isMobileOpen && (
        <button 
          onClick={() => setIsMobileOpen(true)}
          className="lg:hidden fixed top-5 left-4 z-[60] p-2.5 bg-[#020617] border border-white/10 rounded-xl text-green-500 shadow-2xl active:scale-95 transition-all"
        >
          <Menu size={22} />
        </button>
      )}

      {/* 🌑 OVERLAY */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[70] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* ⬅️ SIDEBAR ASIDE */}
      <aside className={cn(
        "bg-white dark:bg-[#020617] border-r border-gray-200 dark:border-white/[0.05] flex flex-col h-screen z-[80] transition-all duration-500 ease-in-out",
        "fixed lg:sticky top-0 left-0", // Desktopda sticky, Mobilda fixed
        isCollapsed ? "lg:w-24" : "lg:w-72",
        isMobileOpen ? "translate-x-0 w-[280px]" : "-translate-x-full lg:translate-x-0",
      )}>
        
        {/* ✨ COLLAPSE BUTTON (Desktop only) */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-10 w-6 h-6 bg-green-500 rounded-full hidden lg:flex items-center justify-center text-black border-2 border-white dark:border-[#020617] hover:scale-110 transition-transform z-[90]"
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        {/* Mobil menyuni yopish tugmasi */}
        <button 
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden absolute right-4 top-5 p-2 text-gray-400 hover:text-white"
        >
          <X size={20} />
        </button>

        {/* Logo Section */}
        <div className={cn("p-8 relative mt-2 lg:mt-0", isCollapsed && "lg:px-4 flex justify-center")}>
          <div className="flex items-center gap-3.5 group">
            <div className="relative">
              <div className="absolute inset-0 bg-green-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
              <div className="relative w-11 h-11 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-300">
                <Target className="text-black w-6 h-6 stroke-[2.5px]" />
              </div>
            </div>
            {(!isCollapsed || isMobileOpen) && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col"
              >
                <span className="text-lg font-black tracking-tight text-gray-900 dark:text-white">
                  SMART<span className="text-green-500">SPORT</span>
                </span>
                <span className="text-[10px] font-bold text-gray-500 tracking-[0.2em] uppercase">Pro Panel</span>
              </motion.div>
            )}
          </div>
        </div>

        {/* Navigation Area */}
        <nav className="flex-1 px-4 py-4 space-y-8 overflow-y-auto custom-scrollbar relative">
          {menuGroups.map((group, idx) => (
            <div key={idx} className="space-y-3">
              {(!isCollapsed || isMobileOpen) && (
                <h3 className="px-4 text-[10px] font-black text-gray-400 dark:text-gray-600 uppercase tracking-[0.25em]">
                  {group.label}
                </h3>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <Link key={item.name} to={item.path} className="relative block group">
                      <div className={cn(
                        "flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 relative",
                        isActive 
                          ? "bg-green-500/10 border border-green-500/20 shadow-[0_0_20px_rgba(34,197,94,0.05)]" 
                          : "hover:bg-gray-50 dark:hover:bg-white/[0.02] border border-transparent",
                        isCollapsed && !isMobileOpen ? "lg:justify-center lg:px-0" : ""
                      )}>
                        <div className={cn(
                          "p-2 rounded-xl transition-all duration-300 shrink-0",
                          isActive ? "bg-green-500 text-black shadow-lg" : "bg-gray-100 dark:bg-white/[0.03] text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
                        )}>
                          <item.icon size={20} className="stroke-[2px]" />
                        </div>
                        
                        {(!isCollapsed || isMobileOpen) && (
                          <span className={cn(
                            "font-bold text-[13.5px] tracking-wide",
                            isActive ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200"
                          )}>
                            {item.name}
                          </span>
                        )}

                        {isActive && !isCollapsed && (
                          <motion.div layoutId="activeInd" className="ml-auto">
                             <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]" />
                          </motion.div>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer Profile Section */}
        <div className="p-4 bg-gradient-to-t from-white dark:from-[#020617] via-transparent to-transparent">
          <div className={cn(
            "relative group rounded-[2rem] bg-gray-50 dark:bg-white/[0.02] border border-gray-200 dark:border-white/[0.05] p-4 transition-all duration-300",
            isCollapsed && !isMobileOpen ? "lg:p-2" : "p-4"
          )}>
            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-green-500 to-emerald-700 p-[1.5px]">
                  <div className="w-full h-full rounded-xl bg-white dark:bg-[#020617] flex items-center justify-center font-black text-green-500 text-xs">
                    AD
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-[#020617] rounded-full" />
              </div>
              
              {(!isCollapsed || isMobileOpen) && (
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black text-gray-900 dark:text-white truncate uppercase tracking-wider">Admin Ismi</p>
                  <p className="text-[10px] text-gray-500 truncate font-medium uppercase tracking-tighter">Pro Account</p>
                </div>
              )}
            </div>

            {(!isCollapsed || isMobileOpen) ? (
              <button 
                onClick={handleLogout}
                className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300 text-[11px] font-black uppercase tracking-wider"
              >
                <LogOut size={14} />
                Chiqish
              </button>
            ) : (
              <button 
                onClick={handleLogout}
                className="mt-2 flex items-center justify-center w-full py-2.5 rounded-xl text-red-500 hover:bg-red-500/10 transition-all"
                title="Chiqish"
              >
                <LogOut size={18} />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;