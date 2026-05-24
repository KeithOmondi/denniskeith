// src/pages/admin/AdminProjects.tsx
import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
  clearProjectError,
  type Project,
} from "../../store/slices/projectSlice";

const COLOR_THEMES = [
  { value: "dark-navy", label: "Dark Navy" },
  { value: "mint",      label: "Mint"      },
  { value: "peach",     label: "Peach"     },
  { value: "yellow",    label: "Yellow"    },
];

interface ProjectFormData {
  title:       string;
  description: string;
  category:    string;
  techStack:   string;   // comma-separated in the form; split to array on submit
  liveUrl:     string;
  githubUrl:   string;
  featured:    boolean;
  sortOrder:   number;
  colorTheme:  string;
}

const initialFormState: ProjectFormData = {
  title:       "",
  description: "",
  category:    "",
  techStack:   "",
  liveUrl:     "",
  githubUrl:   "",
  featured:    false,
  sortOrder:   0,
  colorTheme:  "dark-navy",
};

export default function AdminProjects() {
  const dispatch = useAppDispatch();
  const { projects, loading, actionLoading, error } = useAppSelector((s) => s.projects);

  const [isModalOpen, setIsModalOpen]   = useState(false);
  const [editingId, setEditingId]       = useState<number | null>(null);
  const [formData, setFormData]         = useState<ProjectFormData>(initialFormState);

  // Image file state — separate from formData so we can preview it locally
  const [imageFile, setImageFile]       = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null); // existing URL or local blob
  const fileInputRef                    = useRef<HTMLInputElement>(null);

  useEffect(() => { dispatch(fetchProjects()); }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error, { id: "projects-error" });
      dispatch(clearProjectError());
    }
  }, [error, dispatch]);

  const resetModal = () => {
    setIsModalOpen(false);
    setFormData(initialFormState);
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleCreateOpen = () => {
    setEditingId(null);
    setFormData(initialFormState);
    setImageFile(null);
    setImagePreview(null);
    setIsModalOpen(true);
  };

  const handleEditOpen = (project: Project) => {
    setEditingId(project.id);
    setFormData({
      title:       project.title,
      description: project.description,
      category:    project.category,
      techStack:   Array.isArray(project.techStack) ? project.techStack.join(", ") : "",
      liveUrl:     project.liveUrl   || "",
      githubUrl:   project.githubUrl || "",
      featured:    !!project.featured,
      sortOrder:   project.sortOrder ?? 0,
      colorTheme:  project.colorTheme || "dark-navy",
    });
    // Show the existing Cloudinary image as the initial preview
    setImageFile(null);
    setImagePreview(project.imageUrl || null);
    setIsModalOpen(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    // Revoke previous blob URL to avoid memory leaks
    if (imagePreview?.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Permanently delete this project?")) return;
    await toast.promise(dispatch(deleteProject(id)).unwrap(), {
      loading: "Removing project...",
      success: "Project deleted.",
      error:   "Could not delete project.",
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.category) return;

    // Build FormData so multer can receive the image file alongside the text fields.
    // Typed as FormData explicitly — matches the `FormData | Record<string, unknown>`
    // union in the thunk signatures without needing `as any`.
    const payload: FormData = new FormData();
    payload.append("title",       formData.title);
    payload.append("description", formData.description);
    payload.append("category",    formData.category);
    payload.append("techStack",   formData.techStack); // controller parses comma string
    payload.append("liveUrl",     formData.liveUrl);
    payload.append("githubUrl",   formData.githubUrl);
    payload.append("featured",    String(formData.featured));
    payload.append("sortOrder",   String(formData.sortOrder));
    payload.append("colorTheme",  formData.colorTheme);
    if (imageFile) payload.append("image", imageFile); // field name matches upload.single('image')

    try {
      if (editingId !== null) {
        await dispatch(updateProject({ id: editingId, updates: payload })).unwrap();
        toast.success("Project updated.");
      } else {
        await dispatch(createProject(payload)).unwrap();
        toast.success("Project added to portfolio.");
      }
      resetModal();
    } catch {
      // Errors surfaced via the error effect above
    }
  };

  const inputClass =
    "mt-1.5 block w-full rounded-md border border-gray-700 bg-[#0B1528] px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:border-[#E5A93C] focus:outline-none focus:ring-1 focus:ring-[#E5A93C]";

  const lbl = (text: string, required = false) => (
    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
      {text}{required && " *"}
    </label>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Project Modules Workspace</h1>
          <p className="text-sm text-gray-400">Add, track, modify, or eliminate case studies and codebase entries.</p>
        </div>
        <button
          onClick={handleCreateOpen}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#E5A93C] px-5 py-2.5 text-sm font-bold text-[#0B1528] transition-all hover:bg-[#d4992b] active:scale-[0.98]"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
          </svg>
          Add New Project
        </button>
      </div>

      <hr className="border-gray-800/60" />

      {/* Grid */}
      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-800 border-t-[#E5A93C]" />
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-800 p-12 text-center bg-[#111E35]/20">
          <p className="text-gray-400 text-sm">No projects found. Add your first showcase entry.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative flex flex-col justify-between rounded-lg border border-gray-800/80 bg-[#111E35] shadow-xl transition-all hover:border-gray-700 overflow-hidden"
            >
              {/* Card image strip */}
              {project.imageUrl ? (
                <div className="h-32 w-full overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="h-32 w-full bg-[#0B1528] flex items-center justify-center">
                  <svg className="h-8 w-8 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}

              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                      {project.category}
                    </p>
                    <h3 className="font-bold text-lg text-white group-hover:text-[#E5A93C] transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    {project.featured && (
                      <span className="inline-flex items-center rounded-full bg-[#E5A93C]/10 px-2 py-0.5 text-xs font-bold text-[#E5A93C] border border-[#E5A93C]/20 tracking-wide uppercase">
                        Featured
                      </span>
                    )}
                    <span
                      title={`Theme: ${project.colorTheme}`}
                      className="h-2.5 w-2.5 rounded-full border border-gray-700"
                      style={{
                        background:
                          project.colorTheme === "mint"   ? "#b8e8d2" :
                          project.colorTheme === "peach"  ? "#f7cac9" :
                          project.colorTheme === "yellow" ? "#f9e4b7" :
                          "#0B1528",
                      }}
                    />
                  </div>
                </div>

                <p className="mt-2 text-sm text-gray-400 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.techStack?.map((tech, idx) => (
                    <span key={idx} className="rounded bg-[#0B1528] px-2 py-0.5 text-xs font-medium text-gray-400 border border-gray-800">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-gray-800/60 px-5 py-3">
                <span className="text-[10px] text-gray-600 font-mono">order: {project.sortOrder}</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleEditOpen(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-[#E5A93C] transition-colors"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Modify
                  </button>
                  <span className="text-gray-800 text-xs">|</span>
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-400/80 hover:text-red-400 transition-colors"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── MODAL ─────────────────────────────────────────────────────────── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 px-4 py-6 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-lg border border-gray-800 bg-[#111E35] p-6 shadow-2xl md:p-8">
            <div className="mb-6 flex items-center justify-between border-b border-gray-800 pb-4">
              <h2 className="text-xl font-bold text-white tracking-wide">
                {editingId !== null ? "Modify Project Specifications" : "Register Showcase Project"}
              </h2>
              <button onClick={resetModal} className="rounded p-1 text-gray-400 hover:bg-[#0B1528] hover:text-white">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Title + Category */}
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  {lbl("Project Title", true)}
                  <input type="text" required value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. ShopEase – Full-Stack Store" className={inputClass} />
                </div>
                <div>
                  {lbl("Category", true)}
                  <input type="text" required value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="e.g. FEATURED · E-COMMERCE" className={inputClass} />
                </div>
              </div>

              {/* Description */}
              <div>
                {lbl("Brief Description", true)}
                <input type="text" required value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="High-level summary shown on the project card..." className={inputClass} />
              </div>

              {/* Tech Stack */}
              <div>
                {lbl("Tech Stack (comma-separated)", true)}
                <input type="text" required value={formData.techStack}
                  onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
                  placeholder="React, Node.js, MongoDB, Stripe API" className={inputClass} />
              </div>

              {/* Image upload */}
              <div>
                {lbl("Card Image")}
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-1.5 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-gray-700 bg-[#0B1528] px-4 py-5 text-center transition-colors hover:border-[#E5A93C]/60"
                >
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="max-h-32 rounded object-cover"
                    />
                  ) : (
                    <>
                      <svg className="h-8 w-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-xs text-gray-500">Click to upload image</p>
                    </>
                  )}
                  {imagePreview && (
                    <p className="text-[10px] text-gray-500 mt-1">
                      {imageFile ? imageFile.name : "Current image — click to replace"}
                    </p>
                  )}
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </div>

              {/* Live URL + GitHub URL */}
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  {lbl("Live Demo URL")}
                  <input type="url" value={formData.liveUrl}
                    onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                    placeholder="https://demo.example.com" className={inputClass} />
                </div>
                <div>
                  {lbl("GitHub URL")}
                  <input type="url" value={formData.githubUrl}
                    onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                    placeholder="https://github.com/..." className={inputClass} />
                </div>
              </div>

              {/* Sort Order + Color Theme */}
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  {lbl("Sort Order")}
                  <input type="number" min={0} value={formData.sortOrder}
                    onChange={(e) => setFormData({ ...formData, sortOrder: parseInt(e.target.value, 10) || 0 })}
                    placeholder="0 = first" className={inputClass} />
                  <p className="mt-1 text-[10px] text-gray-600">Lower → appears earlier. Featured card is typically 0.</p>
                </div>
                <div>
                  {lbl("Card Color Theme")}
                  <select value={formData.colorTheme}
                    onChange={(e) => setFormData({ ...formData, colorTheme: e.target.value })}
                    className={inputClass}>
                    {COLOR_THEMES.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Featured toggle */}
              <div className="flex items-center gap-2 py-2">
                <input type="checkbox" id="featured" checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="h-4 w-4 rounded border-gray-700 bg-[#0B1528] text-[#E5A93C] focus:ring-[#E5A93C] focus:ring-offset-0" />
                <label htmlFor="featured" className="text-sm font-medium text-gray-300 select-none">
                  Highlight as <span className="text-[#E5A93C] font-bold">Featured Project</span> on the portfolio landing page
                </label>
              </div>

              {/* Submit tray */}
              <div className="mt-6 flex items-center justify-end gap-3 border-t border-gray-800 pt-4">
                <button type="button" onClick={resetModal}
                  className="rounded-md border border-gray-700 bg-[#0B1528] px-4 py-2 text-sm font-medium text-gray-400 hover:text-white">
                  Cancel
                </button>
                <button type="submit" disabled={actionLoading}
                  className="inline-flex items-center gap-2 rounded-md bg-[#E5A93C] px-5 py-2 text-sm font-bold text-[#0B1528] hover:bg-[#d4992b] disabled:opacity-50">
                  {actionLoading && (
                    <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                  )}
                  {editingId !== null ? "Save Changes" : "Commit Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}