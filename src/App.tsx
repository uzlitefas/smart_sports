import { Routes, Route, Navigate } from "react-router-dom";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import OutletHome from "./pages/Home";
import Hero from "./components/sections/Hero";
import Privacy from "./components/sections/Privacy";
import Terms from "./components/sections/Terms";
import FAQ from "./components/sections/FAQ";
import News from "./components/sections/News";
import Support from "./components/sections/Support";
import Contact from "./components/sections/Contact";
import Tournaments from "./components/sections/Tournaments";
import Ranking from "./components/sections/Ranking";
import Sports from "./components/sections/Sports";
import SportsSection from "./components/sections/SportsSection";
import TournamentDetail from "./components/sections/TournamentDetail";
import SportDetails from "./components/sections/SportsDetail";

// ProtectedRoute: Foydalanuvchi tizimga kirganini tekshiradi
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = localStorage.getItem("auth") === "true";

  if (!isAuthenticated) {
    // Agar login qilmagan bo'lsa, auth sahifasiga yuboramiz
    return <Navigate to="/auth" replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <div className="min-h-screen bg-[#020617] selection:bg-green-500/30 selection:text-green-400">
      <Routes>
        {/* LANDING SAHIFASI */}
        <Route path="/" element={<OutletHome />}>
          {/* bosh */}
          <Route path="/" element={<Hero />} />

          {/* Footer */}
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/news" element={<News />} />
          <Route path="/support" element={<Support />} />
          <Route path="/contact" element={<Contact />} />

          {/* Navbar */}
          <Route path="/ranking" element={<Ranking />} />
          <Route path="/tournament" element={<Tournaments />} />
          <Route path="/tournament/:id" element={<TournamentDetail />} />

          <Route path="/sports" element={<Sports />} />
          <Route path="/sports/:id" element={<SportDetails />} />
        </Route>

        {/* LOGIN/AUTH SAHIFASI */}
        <Route path="/auth" element={<Auth />} />

        {/* DASHBOARD (FAQAT LOGIN QILGANLAR UCHUN) */}
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* NOT FOUND - Noto'g'ri manzil bo'lsa Homega qaytaradi */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
