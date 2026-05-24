// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuthInit } from "./hooks/useAuthInit";
import ProtectedRoute from "./route/ProtectedRoute";
import LoginPage from "./pages/auth/Login";
import AdminLayout from "./components/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProjects from "./pages/admin/AdminProjects";
import AdminSkills from "./pages/admin/AdminSkills";
import AdminContact from "./pages/admin/AdminContact";
import HomePage from "./pages/HomePage";

export default function App() {
  const { isReady } = useAuthInit();

  if (!isReady) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B1528] font-sans antialiased">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-800 border-t-[#E5A93C]" />
        <p className="mt-4 text-sm font-medium tracking-wide text-gray-400">
          Verifying secure workspace session...
        </p>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Gateway */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Management System Base Workspace */}
        <Route element={<ProtectedRoute />}>
          {/* Nest everything under an /admin base path */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} /> {/* matches /admin */}
            <Route path="projects" element={<AdminProjects />} /> {/* matches /admin/projects */}
            <Route path="skills" element={<AdminSkills />} /> {/* matches /admin/skills */}
            <Route path="contact" element={<AdminContact />} /> {/* matches /admin/contact */}
          </Route>
        </Route>

        {/* Catch-all Fallback Redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}