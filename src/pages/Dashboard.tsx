import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import { Routes, Route } from "react-router-dom";
import DashboardHome from "./DashboardHome.tsx"; 
import Analytics from "./Analytics.tsx";
import Athletes from "./Athletes.tsx";
import Training from "./Training.tsx";
import Results from "./Results.tsx";
import Reports from "./Reports.tsx";
import ProfilePage from "./Profile.tsx";
import SettingsPage from "./Settings.tsx";

const Dashboard = () => {
  return (
    // h-screen: Butun ekran balandligini egallaydi va tashqi scrollni yo'qotadi
    <div className="flex h-screen w-full bg-[#020617] text-white overflow-hidden font-sans">
      
      {/* 1. Sidebar - Balandligi h-full bo'lib, o'zining ichida scroll bo'ladi */}
      <Sidebar />

      {/* 2. O'ng tomon konteyneri */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        
        {/* Topbar - sticky yoki oddiy blok (Sidebar ochiq bo'lganda ham o'ngda qoladi) */}
        <Topbar />

        {/* 3. Dinamik Content Area */}
        {/* overflow-y-auto: Faqat sahifa mazmuni scroll bo'ladi */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 lg:p-8 custom-scrollbar">
          {/* Kontent konteyneri - sahifalar orasidagi masofani tartibga soladi */}
          <div className="max-w-[1600px] mx-auto w-full">
            <Routes>
              <Route index element={<DashboardHome />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="athletes" element={<Athletes />} />
              <Route path="training" element={<Training />} />
              <Route path="results" element={<Results />} />
              <Route path="reports" element={<Reports />} />
              <Route path="profile" element={<ProfilePage />} />
               <Route path="settings" element={<SettingsPage />} />

              
              {/* Not Found holati uchun (ixtiyoriy) */}
              <Route path="*" element={<div className="p-10 text-center opacity-50">Sahifa topilmadi</div>} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;