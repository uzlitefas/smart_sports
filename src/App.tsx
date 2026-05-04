import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";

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
        <Route path="/" element={<Home />} />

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
