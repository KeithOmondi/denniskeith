// src/components/AdminHeade

import { useAppSelector } from "../../store/hooks";

interface AdminHeaderProps {
  onMenuToggle: () => void;
}

export default function AdminHeader({ onMenuToggle }: AdminHeaderProps) {
  const { user } = useAppSelector((state) => state.auth);

  return (
    <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-gray-800/60 bg-[#111E35]/80 px-6 backdrop-blur-md">
      {/* Mobile Toggle Trigger */}
      <button
        onClick={onMenuToggle}
        className="rounded-md p-1.5 text-gray-400 hover:bg-[#0B1528] hover:text-white lg:hidden"
        title="Open Navigation Workspace"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Dynamic View Context Identity Indicator */}
      <div className="hidden sm:block">
        <h1 className="text-sm font-semibold tracking-wider text-gray-400 uppercase">
          Management Studio
        </h1>
      </div>

      {/* Active Session Identity Profile Badge Layout */}
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-bold text-white tracking-wide">
            {user?.email?.split("@")[0] || "Administrator"}
          </p>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#E5A93C]">
            {user?.role || "Admin"}
          </span>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-700 bg-[#0B1528] text-sm font-bold text-white shadow-inner">
          {user?.email?.charAt(0).toUpperCase() || "A"}
        </div>
      </div>
    </header>
  );
}