// src/components/AdminSidebar.tsx
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useAppDispatch } from "../../store/hooks";
import { logoutAdmin } from "../../store/slices/authSlice";

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const logoutPromise = dispatch(logoutAdmin()).unwrap();
    
    await toast.promise(logoutPromise, {
      loading: "Ending session context...",
      success: "Logged out cleanly.",
      error: "Could not finalize logout cleanly."
    });

    navigate("/login", { replace: true });
  };

  const linkClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-md px-4 py-3 text-sm font-medium tracking-wide transition-all ${
      isActive
        ? "bg-[#E5A93C] text-[#0B1528] font-bold shadow-lg shadow-[#E5A93C]/10"
        : "text-gray-400 hover:bg-[#111E35] hover:text-white"
    }`;

  return (
    <>
      {/* Background Dimming Layer Overlay for active mobile frames */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed bottom-0 top-0 left-0 z-40 flex w-64 flex-col border-r border-gray-800/80 bg-[#0B1528] transition-transform duration-300 ease-in-out lg:sticky lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Branding Workspace Node */}
        <div className="flex h-16 items-center justify-between border-b border-gray-800/60 px-6 bg-[#111E35]">
          <span className="text-xl font-extrabold tracking-wider text-white">
            WORKSPACE
          </span>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-gray-400 hover:text-white lg:hidden"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Primary Interactive Routes Scaffolding Links */}
        <nav className="flex-1 space-y-1 px-4 py-6">
          {/* CRITICAL FIX: Base Admin Index Route Check */}
          <NavLink to="/admin" end className={linkClasses} onClick={onClose}>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
            </svg>
            Dashboard
          </NavLink>

          {/* CRITICAL FIX: Prefixed /admin/projects Absolute Routing Path */}
          <NavLink to="/admin/projects" className={linkClasses} onClick={onClose}>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            Projects
          </NavLink>

          {/* CRITICAL FIX: Prefixed /admin/skills Absolute Routing Path */}
          <NavLink to="/admin/skills" className={linkClasses} onClick={onClose}>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Skills
          </NavLink>

          {/* CRITICAL FIX: Prefixed /admin/contact Absolute Routing Path */}
          <NavLink to="/admin/contact" className={linkClasses} onClick={onClose}>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Messages
          </NavLink>
        </nav>

        {/* Global Exit Strategy Action Footer Node */}
        <div className="border-t border-gray-800/60 p-4 bg-[#111E35]/30">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-md px-4 py-3 text-sm font-medium text-red-400 transition-colors hover:bg-red-950/30 hover:text-red-300"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout Session
          </button>
        </div>
      </aside>
    </>
  );
}