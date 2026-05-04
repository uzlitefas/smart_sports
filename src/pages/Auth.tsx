import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { Github, Chrome, Apple, ArrowRight, UserPlus, LogIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import runnerBg from '../../public/assets/image/runnerBg/runnerBg.jpg';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true); // Login yoki Registratsiya holati
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("auth", "true");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 relative overflow-hidden">
      {/* FON GRADIENTLARI */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-green-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        layout
        className="w-full max-w-[1000px] grid md:grid-cols-2 rounded-[2.5rem] overflow-hidden border border-white/10 bg-[#0f172a]/40 backdrop-blur-3xl shadow-2xl z-10"
      >
        
        {/* CHAP TOMON: FORMA */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? "login" : "register"}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-8">
                <h2 className="text-4xl font-black text-white tracking-tighter mb-2">
                  {isLogin ? "Xush kelibsiz" : "Ro'yxatdan o'tish"}
                </h2>
                <p className="text-gray-400">
                  {isLogin 
                    ? "Smart Sport tizimiga qaytganingizdan xursandmiz" 
                    : "Platformaga qo'shiling va natijalarni boshqaring"}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <div className="space-y-2">
                    <Label className="text-gray-300 ml-1">To'liq ismingiz</Label>
                    <Input 
                      placeholder="Masalan: Asilbek Mansurov" 
                      className="h-12 bg-white/5 border-white/10 text-white rounded-xl focus:border-green-500" 
                      required 
                    />
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label className="text-gray-300 ml-1">Email</Label>
                  <Input 
                    type="email" 
                    placeholder="example@sport.uz" 
                    className="h-12 bg-white/5 border-white/10 text-white rounded-xl focus:border-green-500" 
                    required 
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between px-1">
                    <Label className="text-gray-300">Parol</Label>
                    {isLogin && (
                      <button type="button" className="text-xs text-green-400 hover:underline">Unitdingizmi?</button>
                    )}
                  </div>
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    className="h-12 bg-white/5 border-white/10 text-white rounded-xl focus:border-green-500" 
                    required 
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-[#b4ff39] text-black hover:bg-[#a2e632] font-black h-14 rounded-xl text-lg mt-4 group"
                >
                  {isLogin ? (
                    <span className="flex items-center">Kirish <LogIn className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
                  ) : (
                    <span className="flex items-center">Ro'yxatdan o'tish <UserPlus className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" /></span>
                  )}
                </Button>
              </form>
            </motion.div>
          </AnimatePresence>

          {/* SOCIAL LOGIN */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/5"></span></div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-[0.2em]"><span className="bg-[#111827] px-4 text-gray-500">Yoki</span></div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Button variant="outline" className="h-12 border-white/10 bg-white/5 hover:bg-white/10 transition-all rounded-xl">
              <Chrome className="w-5 h-5" />
            </Button>
            <Button variant="outline" className="h-12 border-white/10 bg-white/5 hover:bg-white/10 transition-all rounded-xl">
              <Github className="w-5 h-5" />
            </Button>
            <Button variant="outline" className="h-12 border-white/10 bg-white/5 hover:bg-white/10 transition-all rounded-xl">
              <Apple className="w-5 h-5" />
            </Button>
          </div>

          <p className="mt-8 text-center text-sm text-gray-500">
            {isLogin ? "Akkauntingiz yo'qmi?" : "Akkauntingiz bormi?"}{" "}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-green-400 font-bold hover:text-green-300 transition-colors underline-offset-4 hover:underline"
            >
              {isLogin ? "Ro'yxatdan o'ting" : "Tizimga kiring"}
            </button>
          </p>
        </div>

        {/* O'NG TOMON: VIZUAL QISM */}
        <div className="hidden md:flex relative bg-[#020617] border-l border-white/10 overflow-hidden items-center justify-center p-12">
          {/* Neon aylanalar */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute w-[120%] h-[120%] border border-green-500/5 rounded-full"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute w-[80%] h-[80%] border border-green-500/10 rounded-full"
          />
          
          <div className="relative z-10 text-center">
            <motion.img 
              key={isLogin ? "img1" : "img2"}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={runnerBg} 
              alt="Sport" 
              className="w-full max-w-sm mx-auto drop-shadow-[0_0_30px_rgba(34,197,94,0.3)] mb-8"
            />
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white tracking-tight">
                {isLogin ? "Natijalarni tahlil qiling" : "Yangi marralarni zabt eting"}
              </h3>
              <p className="text-gray-400 text-sm max-w-xs mx-auto italic">
                {isLogin 
                  ? "Tizim orqali sportchilarning real vaqtdagi o'sish ko'rsatkichlarini kuzatib boring."
                  : "Bugun ro'yxatdan o'ting va 14 kunlik bepul premium imkoniyatlarga ega bo'ling."}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;