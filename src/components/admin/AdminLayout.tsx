// src/layouts/AdminLayout.tsx
import { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-[#0B1528] text-gray-100 font-sans antialiased">
      {/* Structural Sidebar Drawer Shell */}
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Primary Interactive Application Output Frame Block */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Layout Top Navigation Bar Context */}
        <AdminHeader onMenuToggle={() => setSidebarOpen(true)} />

        {/* Scalable Content Render Frame Canvas */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[#0B1528] p-6 lg:p-8">
          <div className="mx-auto max-w-7xl animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}