import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Laptop, Menu, X, ChevronDown, Sparkles, Shield, Zap } from "lucide-react";

// Shadcn UI komponentlari
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_LINKS = [
  { name: "Dasturlar", href: "#programs", icon: Zap },
  { name: "Yechimlar", href: "#solutions", icon: Shield },
  { name: "Narxlar", href: "#pricing", icon: Sparkles },
  { name: "Kompaniya", href: "#company", icon: Laptop },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-[#020617]/70 backdrop-blur-md border-b border-white/[0.08] py-3 shadow-2xl"
          : "bg-transparent py-6 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* --- LOGO --- */}
        <Link 
          to="/" 
          className="flex items-center gap-2.5 group relative"
        >
          <div className="relative overflow-hidden w-11 h-11 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all duration-300 group-hover:rotate-6 group-hover:scale-105">
            <Laptop className="text-black w-6 h-6 relative z-10" />
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-xl tracking-tight text-white leading-none">
              SMART<span className="text-green-500 italic">SPORT</span>
            </span>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">
              Technology of Future
            </span>
          </div>
        </Link>

        {/* --- DESKTOP NAV --- */}
        <div className="hidden lg:flex items-center gap-2 bg-white/[0.03] border border-white/[0.05] p-1.5 rounded-2xl backdrop-blur-sm">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="px-5 py-2 text-sm font-bold text-gray-400 hover:text-white rounded-xl transition-all relative group overflow-hidden"
            >
              <span className="relative z-10">{item.name}</span>
              <motion.div 
                className="absolute inset-0 bg-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
                whileHover={{ scale: 1.1 }}
              />
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-green-500 transition-all group-hover:w-1/2" />
            </Link>
          ))}
        </div>

        {/* --- ACTIONS --- */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <Button
              onClick={() => navigate("/auth")}
              className="relative group overflow-hidden bg-green-500 hover:bg-green-600 text-black font-black uppercase text-[11px] tracking-wider px-7 h-11 rounded-xl shadow-lg shadow-green-500/20 transition-all active:scale-95"
            >
              <span className="relative z-10">Kirish</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Button>
          </div>

          {/* --- MOBILE MENU TRIGGER --- */}
          <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-white hover:bg-white/10 rounded-xl"
              >
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent 
              side="right" 
              className="w-full sm:w-[350px] bg-[#020617] border-white/5 p-0 flex flex-col"
            >
              <SheetHeader className="p-8 border-b border-white/5">
                <SheetTitle className="text-left flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                        <Laptop className="text-black w-5 h-5" />
                    </div>
                    <span className="text-white font-black italic">SMART SPORT</span>
                </SheetTitle>
              </SheetHeader>
              
              <div className="flex-1 p-8 space-y-6">
                {NAV_LINKS.map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Link
                      to={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="flex items-center gap-4 text-2xl font-bold text-gray-500 hover:text-green-500 transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-green-500/10 group-hover:text-green-500 transition-all">
                        <item.icon size={20} />
                      </div>
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="p-8 border-t border-white/5 space-y-4">
                <Button 
                    className="w-full bg-green-500 hover:bg-green-600 text-black rounded-2xl h-14 font-black uppercase tracking-widest"
                    onClick={() => navigate("/auth")}
                >
                    Hozir boshlang
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;