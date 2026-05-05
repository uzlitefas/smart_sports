import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Laptop, Menu, Zap, Shield, Sparkles } from "lucide-react";

// UI Komponentlar (Shadcn)
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { ModeToggle } from "../shared/mode-toggle";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Bosh sahifa", href: "/home", icon: Zap },
  { name: "Reyting", href: "/ranking", icon: Shield },
  { name: "Turnirlar", href: "/tournament", icon: Sparkles },
  { name: "Sport", href: "/sports", icon: Laptop },
];

const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  // Scroll hodisasini optimallashtirilgan kuzatish
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-300",
        scrolled
          ? "py-3 bg-background/80 backdrop-blur-xl border-b border-border shadow-sm"
          : "py-6 bg-transparent",
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
        {/* --- LOGOTIP --- */}
        <Link
          to="/"
          className="flex items-center gap-3 active:scale-95 transition-transform"
        >
          <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center shadow-[0_5px_15px_rgba(34,197,94,0.3)]">
            <Laptop size={22} className="text-black" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-black tracking-tighter text-foreground uppercase">
              Smart<span className="text-green-500 italic">Sport</span>
            </span>
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">
              Kelajak Texnologiyasi
            </span>
          </div>
        </Link>

        {/* --- DESKTOP NAVIGATSIYA --- */}
        <div className="hidden lg:flex items-center gap-1 bg-secondary/20 p-1 rounded-2xl border border-border/40 backdrop-blur-md">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "relative px-5 py-2.5 text-sm font-bold transition-all rounded-xl",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-background border border-border/50 rounded-lg shadow-sm"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            );
          })}
        </div>

        {/* --- O'NG TOMON: ACTIONS --- */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-3 mr-2">
            <ModeToggle />
            <div className="w-px h-6 bg-border" />
          </div>

          <Button
            onClick={() => navigate("/auth")}
            className="hidden sm:flex bg-green-500 hover:bg-green-600 text-black font-black uppercase text-[11px] tracking-wider px-6 rounded-xl h-11 transition-all active:scale-95 shadow-lg shadow-green-500/15"
          >
            Kirish
          </Button>

          {/* --- MOBIL MENYU (Sheet) --- */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden rounded-xl hover:bg-secondary"
              >
                <Menu className="w-6 h-6 text-foreground" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full sm:w-[380px] p-0 flex flex-col border-border bg-background"
            >
              <SheetHeader className="p-8 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                    <Laptop size={20} className="text-black" />
                  </div>
                  <SheetTitle className="text-2xl font-black italic">
                    SMART SPORT
                  </SheetTitle>
                </div>
              </SheetHeader>

              <nav className="flex-1 p-6 space-y-2">
                {NAV_LINKS.map((link) => (
                  <SheetClose asChild key={link.name}>
                    <Link
                      to={link.href}
                      className={cn(
                        "flex items-center gap-4 p-4 rounded-2xl font-bold transition-all",
                        pathname === link.href
                          ? "bg-secondary text-green-500 border border-border"
                          : "hover:bg-secondary/50 text-muted-foreground",
                      )}
                    >
                      <link.icon size={20} />
                      <span className="text-lg">{link.name}</span>
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              <div className="p-8 border-t border-border space-y-5 bg-secondary/10">
                <div className="flex items-center justify-between px-2">
                  <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                    Tungi rejim
                  </span>
                  <ModeToggle />
                </div>
                <Button
                  className="w-full bg-green-500 hover:bg-green-600 text-black h-14 rounded-2xl font-black uppercase tracking-widest text-md shadow-xl shadow-green-500/10"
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
