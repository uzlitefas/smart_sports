import React from "react";
import { 
  User, Lock, Bell, Globe, 
  Save, ShieldCheck, LogOut 
} from "lucide-react";

// Shadcn UI komponentlari
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

const SettingsPage = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-10">
      {/* Sarlavha qismi */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black tracking-tight text-white uppercase italic">
          Sozlamalar
        </h1>
        <p className="text-muted-foreground text-sm font-medium">
          Tizim va profil parametrlarini boshqarish markazi
        </p>
      </div>

      <Tabs defaultValue="profile" className="w-full space-y-6">
        {/* Tab tugmalari */}
        <TabsList className="bg-[#0f172a] border border-white/5 p-1 h-14 rounded-2xl">
          <TabsTrigger value="profile" className="rounded-xl px-6 data-[state=active]:bg-green-500 data-[state=active]:text-black font-bold transition-all">
            <User className="w-4 h-4 mr-2" /> Profil
          </TabsTrigger>
          <TabsTrigger value="security" className="rounded-xl px-6 data-[state=active]:bg-green-500 data-[state=active]:text-black font-bold transition-all">
            <Lock className="w-4 h-4 mr-2" /> Xavfsizlik
          </TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-xl px-6 data-[state=active]:bg-green-500 data-[state=active]:text-black font-bold transition-all">
            <Bell className="w-4 h-4 mr-2" /> Bildirishnomalar
          </TabsTrigger>
        </TabsList>

        {/* --- PROFIL TABI --- */}
        <TabsContent value="profile">
          <Card className="bg-[#0f172a]/50 border-white/5 rounded-[2.5rem] overflow-hidden backdrop-blur-md">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <div className="p-2 bg-green-500/10 rounded-lg text-green-500">
                  <User size={20} />
                </div>
                Shaxsiy ma'lumotlar
              </CardTitle>
              <CardDescription>Profil ma'lumotlarini tahrirlash</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="ml-1 text-xs font-bold text-gray-500 uppercase tracking-widest">To'liq ism</Label>
                <Input id="name" placeholder="Admin Ismi" className="bg-white/5 border-white/10 rounded-xl h-12 focus-visible:ring-green-500" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="ml-1 text-xs font-bold text-gray-500 uppercase tracking-widest">Email manzil</Label>
                <Input id="email" type="email" placeholder="admin@sport.uz" className="bg-white/5 border-white/10 rounded-xl h-12 focus-visible:ring-green-500" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="ml-1 text-xs font-bold text-gray-500 uppercase tracking-widest">Telefon</Label>
                <Input id="phone" placeholder="+998 90 123 45 67" className="bg-white/5 border-white/10 rounded-xl h-12 focus-visible:ring-green-500" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role" className="ml-1 text-xs font-bold text-gray-500 uppercase tracking-widest">Lavozim</Label>
                <Input id="role" placeholder="Bosh administrator" className="bg-white/5 border-white/10 rounded-xl h-12 focus-visible:ring-green-500" />
              </div>
            </CardContent>
            <CardFooter className="px-8 py-6 bg-white/[0.02] border-t border-white/5">
              <Button className="bg-green-500 hover:bg-green-600 text-black font-black uppercase text-xs px-8 h-12 rounded-xl transition-all">
                <Save className="w-4 h-4 mr-2" /> O'zgarishlarni saqlash
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* --- XAVFSIZLIK TABI --- */}
        <TabsContent value="security">
          <Card className="bg-[#0f172a]/50 border-white/5 rounded-[2.5rem] backdrop-blur-md">
            <CardHeader className="p-8">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <div className="p-2 bg-orange-500/10 rounded-lg text-orange-500">
                  <ShieldCheck size={20} />
                </div>
                Xavfsizlik sozlamalari
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-gray-500 uppercase">Joriy parol</Label>
                  <Input type="password" placeholder="••••••••" className="bg-white/5 border-white/10 rounded-xl h-12" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-gray-500 uppercase">Yangi parol</Label>
                  <Input type="password" placeholder="••••••••" className="bg-white/5 border-white/10 rounded-xl h-12" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-gray-500 uppercase">Tasdiqlash</Label>
                  <Input type="password" placeholder="••••••••" className="bg-white/5 border-white/10 rounded-xl h-12" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="px-8 py-6 border-t border-white/5 flex justify-between">
              <Button variant="outline" className="border-white/10 hover:bg-white/5 rounded-xl h-12 px-8 font-bold">
                Parolni yangilash
              </Button>
              <Button variant="destructive" className="rounded-xl h-12 px-8 font-bold uppercase text-[10px]">
                Hisobni o'chirish
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* --- BILDIRISHNOMALAR TABI --- */}
        <TabsContent value="notifications">
          <Card className="bg-[#0f172a]/50 border-white/5 rounded-[2.5rem] backdrop-blur-md">
            <CardHeader className="p-8">
              <CardTitle className="font-bold">Xabarnoma parametrlari</CardTitle>
              <CardDescription>Qaysi turdagi bildirishnomalarni qabul qilishni belgilang</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-4">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <div className="space-y-0.5">
                  <Label className="text-base font-bold">Email bildirishnomalari</Label>
                  <p className="text-sm text-muted-foreground">Yangi hisobotlar haqida xat olish</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <div className="space-y-0.5">
                  <Label className="text-base font-bold">Tizim yangilanishlari</Label>
                  <p className="text-sm text-muted-foreground">Platforma yangiliklaridan boxabar bo'lish</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SettingsPage;