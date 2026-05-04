import React, { useState, useEffect } from "react";
import {
  Bell, Search, Plus, Command, Moon, Sun,
  ChevronDown, LayoutGrid, Zap, Settings,
  LogOut, User, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut
} from "@/components/ui/dropdown-menu";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

const Topbar = () => {
  const [isDark, setIsDark] = useState(true);
  const [time, setTime] = useState(new Date());
  const navigate = useNavigate();
  // Real vaqtni yangilab turish (Productivity uchun)
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Dark Mode almashtirish funksiyasi
  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <header className="h-20 border-b border-white/[0.08] dark:border-white/[0.05] bg-white/70 dark:bg-[#020617]/70 backdrop-blur-xl px-8 flex items-center justify-between sticky top-0 z-40 transition-colors duration-500">

      {/* 1. LEFT: SEARCH & QUICK COMMANDS */}
      <div className="flex items-center gap-6">
        <div className="relative w-[380px] group">
          <div className="absolute inset-0 bg-green-500/10 blur-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />

          <div className="relative flex items-center">
            <Search className="absolute left-4 w-4 h-4 text-gray-400 group-focus-within:text-green-500 transition-colors" />
            <input
              type="text"
              placeholder="Hamma joydan qidirish..."
              className="w-full bg-gray-100 dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 rounded-2xl py-2.5 pl-11 pr-12 text-sm text-gray-900 dark:text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500/40 transition-all shadow-sm"
            />
            <div className="absolute right-3 flex items-center gap-1 px-2 py-1 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 shadow-sm">
              <Command className="w-3 h-3 text-gray-400" />
              <span className="text-[10px] text-gray-400 font-bold">K</span>
            </div>
          </div>
        </div>

        {/* Productivity Shortcut Icons */}
        <div className="hidden xl:flex items-center gap-1">
          <Button variant="ghost" size="icon" className="rounded-xl text-gray-500 hover:text-green-500 hover:bg-green-500/10 transition-all" title="Tezkor statistika">
            <Zap className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-xl text-gray-500 hover:text-blue-500 hover:bg-blue-500/10 transition-all" title="Ilovalar">
            <LayoutGrid className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* 2. RIGHT: TIME, ACTIONS & PROFILE */}
      <div className="flex items-center gap-4">

        {/* Real-time Clock (Productivity detail) */}
        <div className="hidden md:flex flex-col items-end mr-4 border-r border-gray-200 dark:border-white/10 pr-4">
          <span className="text-sm font-black text-gray-900 dark:text-white tracking-tighter">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
            {time.toLocaleDateString('uz-UZ', { weekday: 'short', day: 'numeric', month: 'short' })}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Theme Toggle - Animated */}
          <motion.button
            whileTap={{ rotate: 180 }}
            onClick={toggleTheme}
            className="p-3 rounded-2xl bg-gray-100 dark:bg-white/[0.03] border border-gray-200 dark:border-white/5 text-gray-500 dark:text-gray-400 hover:text-orange-500 dark:hover:text-yellow-400 transition-all"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>

          {/* Notifications */}
          <div className="relative group">
            <motion.button
              whileHover={{ y: -2 }}
              className="p-3 rounded-2xl bg-gray-100 dark:bg-white/[0.03] border border-gray-200 dark:border-white/5 text-gray-500 dark:text-gray-400 hover:bg-white dark:hover:bg-white/[0.08] transition-all"
            >
              <Bell size={20} />
              <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-[#020617] animate-pulse" />
            </motion.button>
          </div>

          {/* User Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center gap-3 ml-2 p-1.5 pr-4 rounded-2xl bg-gray-100 dark:bg-white/[0.03] border border-gray-200 dark:border-white/5 hover:border-green-500/30 cursor-pointer transition-all group">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-white/20 group-hover:border-green-500/50 transition-all shadow-md">
                    <img src="https://github.com/shadcn.png" alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-[3px] border-white dark:border-[#020617] rounded-full shadow-sm" />
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-xs font-black text-gray-900 dark:text-white leading-none tracking-tight">Admin Ismi</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Sparkles className="w-3 h-3 text-green-500" />
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">Premium</p>
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors" />
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-72 bg-white/90 dark:bg-[#0f172a]/95 backdrop-blur-2xl border-gray-200 dark:border-white/10 p-2 rounded-[28px] shadow-2xl mt-3 animate-in fade-in zoom-in-95">
              <DropdownMenuLabel className="px-4 py-4">
                <div className="flex flex-col gap-1">
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-[0.2em]">Asosiy Hisob</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">admin@sport.uz</p>
                </div>
              </DropdownMenuLabel>

              <DropdownMenuSeparator className="bg-gray-100 dark:bg-white/5 mx-2" />

              <div className="grid grid-cols-2 gap-1 p-1">
                {/* MUHIM: /dashboard/profile deb yozilishi shart */}
                <DropdownMenuItem
                  onClick={() => navigate("/dashboard/profile")}
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl py-4 focus:bg-blue-500/10 group cursor-pointer"
                >
                  <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                    <User size={18} />
                  </div>
                  <span className="text-[11px] font-bold dark:text-white">Profil</span>
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => navigate("/dashboard/settings")}
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl py-4 focus:bg-orange-500/10 group cursor-pointer"
                >
                  <div className="p-2 rounded-xl bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                    <Settings size={18} />
                  </div>
                  <span className="text-[11px] font-bold dark:text-white">Sozlamalar</span>
                </DropdownMenuItem>
              </div>

              <DropdownMenuSeparator className="bg-gray-100 dark:bg-white/5 mx-2" />

              <DropdownMenuItem   onClick={() => navigate("/")} className="rounded-[18px] focus:bg-red-500/10 text-red-500 py-3 px-4 cursor-pointer group flex items-center justify-between mx-1 mb-1 mt-1 transition-all">
                <Link to={"/"}>
                  <div className="flex items-center gap-3">
                    <LogOut size={18} className="group-hover:translate-x-1 transition-transform" />
                    <span className="font-bold text-sm">Chiqish</span>
                  </div>
                </Link>
                <DropdownMenuShortcut className="text-[10px] opacity-50 font-bold">⇧⌘Q</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Topbar;