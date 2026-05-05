import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  UploadCloud,
  ShieldCheck,
  CreditCard,
  LogIn,
  Dumbbell,
  Mail,
  Lock,
  User,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import runnerBg from "../../public/assets/image/runnerBg/runnerBg.jpg";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("auth", "true");
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center p-4 relative overflow-hidden">
      {/* DINAMIK FON BEZAKLARI */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-emerald-600/20 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full" />
        <div className="absolute top-[30%] left-[40%] w-[2px] h-[300px] bg-gradient-to-b from-transparent via-emerald-500/50 to-transparent rotate-45" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-[1200px] grid md:grid-cols-2 rounded-[3.5rem] overflow-hidden border border-white/5 bg-slate-950/40 backdrop-blur-2xl shadow-[0_35px_60px_-15px_rgba(0,0,0,0.6)] z-10"
      >
        {/* CHAP TOMON: FORM */}
        <div className="p-8 md:p-16 flex flex-col justify-center relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? "login" : "register"}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6">
                  <Sparkles size={12} />
                  <span>Professional Platforma</span>
                </div>
                <h2 className="text-5xl font-black text-white tracking-tighter mb-4 italic">
                  {isLogin ? "LOG IN" : "JOIN AS TRAINER"}
                </h2>
                <p className="text-slate-400 text-lg">
                  {isLogin
                    ? "Tizimga kiring va shogirdlar tahlilini boshlang."
                    : "O'z faoliyatingizni qonuniy va professional boshlang."}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {!isLogin && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* To'liq ism */}
                    <div className="space-y-2 col-span-2">
                      <Label className="text-slate-400 text-xs font-bold uppercase ml-1">
                        F.I.SH (Pasport bo'yicha)
                      </Label>
                      <div className="relative">
                        <User
                          className="absolute left-4 top-3.5 text-emerald-500/50"
                          size={18}
                        />
                        <Input
                          className="pl-12 h-14 bg-white/5 border-white/10 rounded-2xl focus:border-emerald-500 transition-all text-white"
                          placeholder="Mansurov Asilbek"
                        />
                      </div>
                    </div>

                    {/* Pasport Seriya */}
                    <div className="space-y-2">
                      <Label className="text-slate-400 text-xs font-bold uppercase ml-1">
                        Pasport Seriya & Raqam
                      </Label>
                      <div className="relative">
                        <CreditCard
                          className="absolute left-4 top-3.5 text-emerald-500/50"
                          size={18}
                        />
                        <Input
                          className="pl-12 h-14 bg-white/5 border-white/10 rounded-2xl focus:border-emerald-500 text-white uppercase"
                          placeholder="AA 1234567"
                        />
                      </div>
                    </div>

                    {/* Yo'nalish */}
                    <div className="space-y-2">
                      <Label className="text-slate-400 text-xs font-bold uppercase ml-1">
                        Yo'nalish
                      </Label>
                      <Select>
                        <SelectTrigger className="h-14 bg-white/5 border-white/10 rounded-2xl text-slate-300">
                          <SelectValue placeholder="Sport turi" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-900 border-white/10 text-white">
                          <SelectItem value="gym">Bodibilding</SelectItem>
                          <SelectItem value="box">Boks / MMA</SelectItem>
                          <SelectItem value="swim">Suzish</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Hujjat yuklash (Passport/Sertifikat) */}
                    <div className="space-y-2 col-span-2">
                      <Label className="text-slate-400 text-xs font-bold uppercase ml-1">
                        Murabbiylik hujjati (PDF/JPG)
                      </Label>
                      <div className="group relative border-2 border-dashed border-white/10 rounded-2xl p-4 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all cursor-pointer flex items-center justify-center gap-3">
                        <UploadCloud className="text-emerald-500 group-hover:animate-bounce" />
                        <span className="text-sm text-slate-400 group-hover:text-emerald-400 transition-colors">
                          Hujjatni yuklash yoki bu yerga tashlang
                        </span>
                        <input
                          type="file"
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label className="text-slate-400 text-xs font-bold uppercase ml-1">
                    Email
                  </Label>
                  <div className="relative">
                    <Mail
                      className="absolute left-4 top-3.5 text-emerald-500/50"
                      size={18}
                    />
                    <Input
                      type="email"
                      className="pl-12 h-14 bg-white/5 border-white/10 rounded-2xl focus:border-emerald-500 text-white"
                      placeholder="coach@sport.uz"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-400 text-xs font-bold uppercase ml-1">
                    Parol
                  </Label>
                  <div className="relative">
                    <Lock
                      className="absolute left-4 top-3.5 text-emerald-500/50"
                      size={18}
                    />
                    <Input
                      type="password"
                      className="pl-12 h-14 bg-white/5 border-white/10 rounded-2xl focus:border-emerald-500 text-white"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <Button className="w-full h-16 bg-emerald-500 text-black hover:bg-emerald-400 font-black text-lg rounded-[1.5rem] shadow-[0_15px_30px_-10px_rgba(16,185,129,0.4)] transition-all active:scale-95 flex items-center justify-center gap-3">
                  {isLogin ? (
                    <>
                      <LogIn size={22} /> TIZIMGA KIRISH
                    </>
                  ) : (
                    <>
                      <ShieldCheck size={22} /> RO'YXATDAN O'TISH
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          </AnimatePresence>

          <p className="mt-8 text-center text-slate-500 font-medium">
            {isLogin ? "Yangi murabbiymisiz?" : "Hisobingiz bormi?"}{" "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-emerald-400 font-black hover:underline underline-offset-8 decoration-emerald-500/50 ml-2 uppercase tracking-tighter"
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </p>
        </div>

        {/* O'NG TOMON: VIZUAL CARD */}
        <div className="hidden md:flex relative bg-[#010309] items-center justify-center p-12 overflow-hidden border-l border-white/5">
          {/* Animated Background Rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[500px] h-[500px] border border-emerald-500/10 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="w-[350px] h-[350px] border border-emerald-500/20 rounded-full absolute animate-[spin_15s_linear_infinite_reverse]" />
          </div>

          {!isLogin ? (
            <div className="relative z-10 w-full max-w-sm perspective-1000">
              <motion.div
                whileHover={{
                  y: -12,
                  rotateX: 5,
                  rotateY: -5,
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 backdrop-blur-2xl border border-white/10 p-8 rounded-[3rem] relative overflow-hidden group shadow-2xl transition-all duration-500"
              >
                {/* 1. Skanerlash animatsiyasi (Shimmer effect) */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />

                {/* Glass Card Bezaklar */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/20 blur-3xl rounded-full group-hover:bg-emerald-500/40 group-hover:scale-150 transition-all duration-700" />
                <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-blue-500/10 blur-2xl rounded-full" />

                {/* Icon Bezak */}
                <motion.div
                  animate={{ rotate: [0, 10, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 5,
                    ease: "easeInOut",
                  }}
                  className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-emerald-500/40 relative z-10"
                >
                  <Dumbbell size={32} className="text-black" />
                </motion.div>

                <div className="relative z-10">
                  <h3 className="text-3xl font-black text-white mb-4 italic leading-tight tracking-tighter">
                    SMART COACH <br />
                    <span className="text-emerald-500 font-normal not-italic bg-emerald-500/10 px-2 py-0.5 rounded-lg border border-emerald-500/20">
                      CERTIFIED
                    </span>
                  </h3>

                  {/* Ro'yxat punktlari uchun kechikuvchi animatsiya */}
                  <div className="space-y-4 mb-8">
                    {[
                      "Haqiqiy vaqtda tahlillar",
                      "Avtomatlashtirilgan dars jadvali",
                      "Litsenziyalangan murabbiy maqomi",
                    ].map((text, idx) => (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.2 }}
                        key={idx}
                        className="flex items-center gap-3 text-slate-300 text-sm group/item"
                      >
                        <div className="w-2 h-2 bg-emerald-500 rounded-full group-hover/item:scale-150 transition-transform shadow-[0_0_8px_rgba(16,185,129,1)]" />
                        <span className="group-hover/item:text-white transition-colors">
                          {text}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Status bloki */}
                  <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl backdrop-blur-md relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/5 to-transparent" />
                    <p className="text-[10px] text-emerald-400/80 font-bold uppercase tracking-widest mb-1 relative z-10">
                      Tizim Holati
                    </p>
                    <div className="flex items-center gap-2 relative z-10">
                      <div className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                      </div>
                      <p className="text-white font-bold italic text-sm uppercase tracking-tight">
                        Aktiv / Himoyalangan
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Statistik Label - Floating Effect */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-8 -right-8 bg-emerald-500 p-6 rounded-[2.5rem] text-black shadow-[0_20px_40px_rgba(16,185,129,0.3)] z-20 border-4 border-slate-950"
              >
                <div className="flex flex-col items-center">
                  <FileText size={24} className="mb-1" />
                  <div className="text-2xl font-black leading-none">100%</div>
                  <div className="text-[8px] font-black uppercase text-center leading-tight mt-1">
                    Xavfsiz <br /> Ma'lumot
                  </div>
                </div>
              </motion.div>
            </div>
          ) : (
            /* Login holatidagi RunnerBG qismi */
            <motion.div
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5 }}
              className="relative w-full h-full flex items-center justify-center group"
            >
              {/* Rasm ustidagi qatlamlar */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent z-10" />
              <div className="absolute inset-0 bg-emerald-500/10 mix-blend-overlay z-10 group-hover:bg-transparent transition-all duration-700" />

              <img
                src={runnerBg}
                alt="runner"
                className="w-full h-[80%] object-cover rounded-[4rem] grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100 shadow-2xl border border-white/5"
              />

              {/* Rasm ustidagi matnli bezak */}
              <div className="absolute bottom-20 left-10 z-20 overflow-hidden">
                <motion.h4
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-6xl font-black text-white/10 uppercase italic leading-none select-none"
                >
                  No Pain
                  <br />
                  No Gain
                </motion.h4>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;
