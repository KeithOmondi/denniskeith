// src/components/Projects.tsx
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchProjects } from "../../store/slices/projectSlice";

// ── Helpers ────────────────────────────────────────────────────────────────

const getTechArray = (techStack: string[] | string | undefined): string[] => {
  if (!techStack) return [];
  if (Array.isArray(techStack)) return techStack;
  return techStack.split(",").map((t) => t.trim());
};

// Background colours cycle by card position — only cosmetic, not data-driven
const CARD_BG = ["bg-emerald-50", "bg-amber-50", "bg-rose-100/60"];

// ── Types ──────────────────────────────────────────────────────────────────

type Project = {
  id: string | number;
  title: string;
  description?: string;
  techStack?: string[] | string;
  liveUrl?: string;
  githubUrl?: string;
  category?: string;
  imageUrl?: string;
  featured?: boolean;
};

// ── SmallCard — OUTSIDE Projects to avoid "component created during render" ──

function SmallCard({ project, bgClass }: { project: Project; bgClass: string }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-md shadow-gray-100/60 transition-shadow hover:shadow-lg h-full">

      {/* Illustration / image header — uses project imageUrl if available */}
      <div
        className={`flex items-center justify-center overflow-hidden shrink-0 ${
          project.imageUrl ? "" : bgClass
        }`}
        style={{ height: "130px" }}
      >
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        ) : (
          // Fallback: first letter of title as a large monogram
          <span className="text-5xl font-black text-white/30 select-none uppercase">
            {project.title?.[0] ?? "P"}
          </span>
        )}
      </div>

      {/* Text content — ALL from the DB project object */}
      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-2">
          {/* Use project.category directly — never hardcoded */}
          {project.category && (
            <span className="block text-[9px] font-black uppercase tracking-widest text-gray-400">
              {project.category}
            </span>
          )}
          <h3 className="text-base font-black tracking-tight text-[#0B1528]">
            {project.title}
          </h3>
          <p className="line-clamp-3 text-xs font-medium leading-relaxed text-gray-500">
            {project.description}
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {getTechArray(project.techStack)
              .slice(0, 3)
              .map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-gray-200 bg-white px-2.5 py-0.5 text-[10px] font-semibold text-gray-500"
                >
                  {tech}
                </span>
              ))}
          </div>
          <div className="flex items-center gap-4 border-t border-gray-100 pt-3 text-[11px] font-bold tracking-wide">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#1E40AF] transition-colors hover:text-blue-800"
              >
                Live demo →
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 transition-colors hover:text-gray-700"
              >
                GitHub →
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────

export default function Projects() {
  const dispatch = useAppDispatch();
  const { projects, loading } = useAppSelector((state) => state.projects);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const featuredProject = projects.find((p) => p.featured) || projects[0];
  const regularProjects = projects
    .filter((p) => p.id !== featuredProject?.id)
    .slice(0, 3);

  const card1 = regularProjects[0]; // top-right  (wide)
  const card2 = regularProjects[1]; // bottom-left
  const card3 = regularProjects[2]; // bottom-right

  return (
    <section
      id="projects"
      className="w-full bg-[#FAFAFA] px-6 py-20 md:px-12 lg:px-24"
    >
      <div className="mx-auto w-full max-w-7xl space-y-10">

        {/* ── SECTION HEADER ── */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="h-[2px] w-6 bg-[#1E40AF]" />
              <span className="text-xs font-black uppercase tracking-widest text-gray-400">
                Portfolio
              </span>
            </div>
            <h2 className="font-serif text-4xl font-black tracking-tight text-[#0B1528] sm:text-5xl">
              Featured Projects
            </h2>
          </div>
          <Link
            to="/archive"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full border border-gray-300 bg-white px-5 text-xs font-bold text-gray-600 shadow-sm transition-all hover:bg-gray-50 active:scale-[0.98]"
          >
            View all projects →
          </Link>
        </div>

        {/* ── LOADING STATE ── */}
        {loading && projects.length === 0 ? (
          <div className="flex h-64 items-center justify-center">
            <div className="h-7 w-7 animate-spin rounded-full border-4 border-gray-200 border-t-[#1E40AF]" />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-5 lg:grid-rows-2">

            {/* ── FEATURED — 3 cols × 2 rows ── */}
            {featuredProject && (
              <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-blue-900 bg-[#0E203D] p-8 text-white shadow-xl lg:col-span-3 lg:row-span-2">

                {/* Faded watermark — single line, never wraps */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-16 select-none text-center font-black uppercase tracking-widest text-white/[0.04] whitespace-nowrap overflow-hidden"
                  style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
                >
                  {featuredProject.title}
                </div>

                {/* Top content */}
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#E5A93C]">
                    <span>★ Featured</span>
                    {/* Only show category if it exists in DB and isn't empty */}
                    {featuredProject.category && (
                      <>
                        <span className="text-white/30">•</span>
                        <span className="text-white/60">{featuredProject.category}</span>
                      </>
                    )}
                  </div>
                  <h3 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                    {featuredProject.title}
                  </h3>
                  <p className="text-sm font-medium leading-relaxed text-slate-300/90">
                    {featuredProject.description}
                  </p>
                </div>

                {/* Bottom content */}
                <div className="relative z-10 mt-8 space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {getTechArray(featuredProject.techStack).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.07] px-3 py-1 text-[10px] font-bold tracking-wide text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-5 text-xs font-bold tracking-wide">
                    {featuredProject.liveUrl && (
                      <a
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-white transition-colors hover:text-[#E5A93C]"
                      >
                        Live demo →
                      </a>
                    )}
                    {featuredProject.githubUrl && (
                      <a
                        href={featuredProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-400 transition-colors hover:text-white"
                      >
                        GitHub →
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ── CARD 1 — top-right, col-span-2 ── */}
            {card1 && (
              <div className="lg:col-span-2 lg:row-span-1">
                <SmallCard project={card1} bgClass={CARD_BG[0]} />
              </div>
            )}

            {/* ── CARD 2 — bottom-left ── */}
            {card2 && (
              <div className="lg:col-span-1 lg:row-span-1">
                <SmallCard project={card2} bgClass={CARD_BG[1]} />
              </div>
            )}

            {/* ── CARD 3 — bottom-right ── */}
            {card3 && (
              <div className="lg:col-span-1 lg:row-span-1">
                <SmallCard project={card3} bgClass={CARD_BG[2]} />
              </div>
            )}

          </div>
        )}
      </div>
    </section>
  );
}