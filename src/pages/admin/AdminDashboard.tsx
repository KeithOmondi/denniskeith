// src/pages/admin/AdminDashboard.tsx
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchProjects } from "../../store/slices/projectSlice";
import { fetchSkills } from "../../store/slices/skillSlice";
import { fetchContactMessages } from "../../store/slices/contactSlice";

export default function AdminDashboard() {
  const dispatch = useAppDispatch();

  // Extract relevant information nodes from app slices
  const { projects, loading: projectsLoading } = useAppSelector((state) => state.projects);
  const { skills, loading: skillsLoading } = useAppSelector((state) => state.skills);
  const { messages, loading: contactLoading } = useAppSelector((state) => state.contact);

  // Synchronize data states upon workspace layout configuration updates
  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchSkills());
    dispatch(fetchContactMessages());
  }, [dispatch]);

  // Compute systemic overview metric counters
  const totalProjects = projects.length;
  const featuredProjects = projects.filter((p) => p.featured).length;
  const totalSkills = skills.length;
  const unreadMessages = messages.filter((m) => !m.isRead).length;

  // Extract a prioritized slice of recent active events
  const recentMessages = [...messages]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  const recentProjects = [...projects].slice(0, 3);

  const globalLoading = projectsLoading || skillsLoading || contactLoading;

  if (globalLoading && totalProjects === 0 && totalSkills === 0 && messages.length === 0) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-800 border-t-[#E5A93C]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Upper Welcoming Deck Container */}
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Studio Matrix Dashboard</h1>
        <p className="text-sm text-gray-400">Central telemetry summary tracking workspace data flows, core skills, and interaction metrics.</p>
      </div>

      <hr className="border-gray-800/60" />

      {/* ── METRICS OVERVIEW CARD BLOCK GRID ──────────────────────────────── */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {/* Core Showcase Card Entry */}
        <div className="rounded-lg border border-gray-800/80 bg-[#111E35] p-5 shadow-md flex items-center justify-between group hover:border-gray-700 transition-colors">
          <div className="space-y-1">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">Total Projects</span>
            <span className="block text-2xl font-black text-white">{totalProjects}</span>
            <span className="text-xs font-medium text-[#E5A93C]/90">{featuredProjects} Highlighted</span>
          </div>
          <div className="rounded-md bg-[#0B1528] p-3 border border-gray-800 text-[#E5A93C]">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
        </div>

        {/* Skill Telemetry Index Block */}
        <div className="rounded-lg border border-gray-800/80 bg-[#111E35] p-5 shadow-md flex items-center justify-between group hover:border-gray-700 transition-colors">
          <div className="space-y-1">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">Indexed Stack</span>
            <span className="block text-2xl font-black text-white">{totalSkills}</span>
            <span className="text-xs font-medium text-gray-400">Framework Technologies</span>
          </div>
          <div className="rounded-md bg-[#0B1528] p-3 border border-gray-800 text-gray-400 group-hover:text-white transition-colors">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
        </div>

        {/* Pending Communications Module Card */}
        <div className="rounded-lg border border-gray-800/80 bg-[#111E35] p-5 shadow-md flex items-center justify-between group hover:border-gray-700 transition-colors">
          <div className="space-y-1">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">Active Inquiries</span>
            <span className="block text-2xl font-black text-white">{unreadMessages}</span>
            <span className="text-xs font-medium text-red-400">Awaiting Read Sync</span>
          </div>
          <div className="rounded-md bg-[#0B1528] p-3 border border-gray-800 text-red-400/80">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
        </div>

        {/* Total Correspondence Metrics Card */}
        <div className="rounded-lg border border-gray-800/80 bg-[#111E35] p-5 shadow-md flex items-center justify-between group hover:border-gray-700 transition-colors">
          <div className="space-y-1">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">Total Inbox Size</span>
            <span className="block text-2xl font-black text-white">{messages.length}</span>
            <span className="text-xs font-medium text-gray-400">Archived Conversations</span>
          </div>
          <div className="rounded-md bg-[#0B1528] p-3 border border-gray-800 text-gray-400">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2m-4-1v8m0 0l3-3m-3 3L9 8m-5 5h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293h3.172a1 1 0 00.707-.293l2.414-2.414a1 1 0 01.707-.293H20" />
            </svg>
          </div>
        </div>
      </div>

      {/* ── TWO-COLUMN SPLIT ACTION ROWS WORKSPACE SECTION ─────────────────── */}
      <div className="grid gap-6 lg:grid-cols-3">
        
        {/* Left Column Section Layout Block - Incoming Communications */}
        <div className="rounded-lg border border-gray-800/80 bg-[#111E35] shadow-md lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-gray-800/60 px-5 py-4 bg-[#111E35]">
              <h3 className="font-bold text-sm uppercase tracking-wider text-white">Recent Correspondence</h3>
              <Link to="/contact" className="text-xs font-semibold text-[#E5A93C] hover:underline">
                Open Full Inbox &rarr;
              </Link>
            </div>

            <div className="divide-y divide-gray-800/40 px-2">
              {recentMessages.length === 0 ? (
                <div className="p-8 text-center text-sm text-gray-500">
                  No portfolio records found inside correspondence queues.
                </div>
              ) : (
                recentMessages.map((msg) => (
                  <div key={msg.id} className="flex items-start justify-between gap-4 p-4 hover:bg-[#0B1528]/20 rounded-md transition-colors">
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className={`text-sm font-bold truncate ${!msg.isRead ? "text-[#E5A93C]" : "text-white"}`}>
                          {msg.name}
                        </p>
                        {!msg.isRead && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#E5A93C] shrink-0" />
                        )}
                      </div>
                      <p className="text-xs font-medium text-gray-300 truncate">{msg.subject}</p>
                      <p className="text-xs text-gray-400 line-clamp-1 select-none">{msg.message}</p>
                    </div>
                    <span className="text-[10px] text-gray-500 whitespace-nowrap pt-0.5 font-medium">
                      {new Date(msg.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
          <div className="border-t border-gray-800/60 p-3 bg-[#0B1528]/10 text-center" />
        </div>

        {/* Right Column Component Layer Block - Recent Codebase Modules */}
        <div className="rounded-lg border border-gray-800/80 bg-[#111E35] shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-gray-800/60 px-5 py-4 bg-[#111E35]">
              <h3 className="font-bold text-sm uppercase tracking-wider text-white">Latest Projects</h3>
              <Link to="/projects" className="text-xs font-semibold text-[#E5A93C] hover:underline">
                Manage &rarr;
              </Link>
            </div>

            <div className="divide-y divide-gray-800/40 px-4 py-2">
              {recentProjects.length === 0 ? (
                <div className="p-8 text-center text-sm text-gray-500">
                  No active showcase metrics configured.
                </div>
              ) : (
                recentProjects.map((project) => (
                  <div key={project.id} className="py-3 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-white tracking-wide truncate group-hover:text-[#E5A93C]">
                        {project.title}
                      </span>
                      {project.featured && (
                        <span className="rounded bg-[#E5A93C]/10 px-1.5 py-0.5 text-[9px] font-black tracking-wider uppercase text-[#E5A93C] border border-[#E5A93C]/10">
                          Core
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
          <div className="border-t border-gray-800/60 p-3 bg-[#0B1528]/10 text-center" />
        </div>

      </div>
    </div>
  );
}