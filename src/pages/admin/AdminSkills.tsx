// src/pages/admin/AdminSkills.tsx
import React, { useEffect, useRef, useState } from 'react';
import { toast } from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  fetchSkills,
  createSkill,
  updateSkill,
  deleteSkill,
  clearSkillError,
  type Skill,
} from '../../store/slices/skillSlice';

const TOOL_CATEGORIES = ['Database', 'DevOps', 'Other'];
const ALL_CATEGORIES  = ['Frontend', 'Backend', 'Database', 'DevOps', 'Mobile', 'Other'];

interface SkillFormData {
  name: string;
  category: string;
  level: number | null;
  sortOrder: number;
}

const initialFormState: SkillFormData = {
  name: '',
  category: 'Frontend',
  level: 80,
  sortOrder: 0,
};

const isToolCategory = (cat: string) => TOOL_CATEGORIES.includes(cat);

export default function AdminSkills() {
  const dispatch = useAppDispatch();
  const { skills, loading, actionLoading, error } = useAppSelector((s) => s.skills);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId]     = useState<number | null>(null);
  const [formData, setFormData]       = useState<SkillFormData>(initialFormState);

  // Icon file state — separate from formData since it's a File, not a string
  const [iconFile, setIconFile]         = useState<File | null>(null);
  const [iconPreview, setIconPreview]   = useState<string | null>(null); // existing URL from DB
  const fileInputRef                    = useRef<HTMLInputElement>(null);

  useEffect(() => { dispatch(fetchSkills()); }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error, { id: 'skills-error' });
      dispatch(clearSkillError());
    }
  }, [error, dispatch]);

  const handleCategoryChange = (category: string) => {
    setFormData((prev) => ({
      ...prev,
      category,
      level: isToolCategory(category) ? null : (prev.level ?? 80),
    }));
  };

  const handleIconChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setIconFile(file);
    if (file) {
      // Show a local object URL as preview immediately — no upload yet
      setIconPreview(URL.createObjectURL(file));
    }
  };

  const clearIcon = () => {
    setIconFile(null);
    setIconPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleCreateOpen = () => {
    setEditingId(null);
    setFormData(initialFormState);
    clearIcon();
    setIsModalOpen(true);
  };

  const handleEditOpen = (skill: Skill) => {
    setEditingId(skill.id);
    setFormData({
      name:      skill.name,
      category:  skill.category,
      level:     skill.level,
      sortOrder: skill.sortOrder,
    });
    setIconFile(null);
    // Show the existing icon from DB as preview
    setIconPreview(skill.iconUrl ?? null);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Remove this skill from your profile?')) return;
    await toast.promise(dispatch(deleteSkill(id)).unwrap(), {
      loading: 'Removing...',
      success: 'Skill deleted.',
      error:   'Could not delete skill.',
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.category) return;

    // Build a FormData payload so multer can receive the file on the backend
    const fd = new FormData();
    fd.append('name',      formData.name.trim());
    fd.append('category',  formData.category);
    fd.append('sortOrder', String(formData.sortOrder));

    const resolvedLevel = isToolCategory(formData.category)
      ? null
      : Math.min(Math.max(Number(formData.level), 1), 100);

    if (resolvedLevel !== null) {
      fd.append('level', String(resolvedLevel));
    }

    // Attach the file only if a new one was selected
    if (iconFile) {
      fd.append('icon', iconFile);
    }

    try {
      if (editingId !== null) {
        await dispatch(updateSkill({ id: editingId, updates: fd })).unwrap();
        toast.success('Skill updated.');
      } else {
        await dispatch(createSkill(fd)).unwrap();
        toast.success('Skill added.');
      }
      setIsModalOpen(false);
      setFormData(initialFormState);
      clearIcon();
    } catch {
      // Errors surface via the global error useEffect
    }
  };

  const grouped = ALL_CATEGORIES.reduce<Record<string, Skill[]>>((acc, cat) => {
    acc[cat] = skills.filter((s) => s.category.toLowerCase() === cat.toLowerCase());
    return acc;
  }, {});

  return (
    <div className="space-y-6">

      {/* ── HEADER ── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">Core Competencies Matrix</h1>
          <p className="text-sm text-gray-400">Manage skills (progress bars) and tools (icon cards).</p>
        </div>
        <button
          onClick={handleCreateOpen}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#E5A93C] px-5 py-2.5 text-sm font-bold text-[#0B1528] transition-all hover:bg-[#d4992b] active:scale-[0.98]"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
          </svg>
          Add Skill / Tool
        </button>
      </div>

      <hr className="border-gray-800/60" />

      {/* ── SKILL GRID ── */}
      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-800 border-t-[#E5A93C]" />
        </div>
      ) : skills.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-800 p-12 text-center">
          <p className="text-sm text-gray-400">No skills yet. Add your first one above.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {ALL_CATEGORIES.map((category) => {
            const items = grouped[category] ?? [];
            if (items.length === 0) return null;
            const isTool = isToolCategory(category);

            return (
              <div key={category} className="space-y-3">
                <div className="flex items-center gap-2">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-[#E5A93C]">{category}</h2>
                  <span className="text-[10px] font-medium text-gray-600">
                    {isTool ? '— icon cards' : '— progress bars'}
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((skill) => (
                    <div
                      key={skill.id}
                      className="group flex flex-col justify-between rounded-md border border-gray-800 bg-[#111E35] p-4 shadow-md transition-all hover:border-gray-700"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          {/* Icon preview on the card */}
                          {skill.iconUrl && (
                            <img
                              src={skill.iconUrl}
                              alt={skill.name}
                              className="h-8 w-8 rounded object-contain flex-shrink-0"
                              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                            />
                          )}
                          <span className="flex-1 text-sm font-bold text-white transition-colors group-hover:text-[#E5A93C]">
                            {skill.name}
                          </span>
                          {skill.level !== null ? (
                            <span className="text-xs font-semibold text-gray-400">{skill.level}%</span>
                          ) : (
                            <span className="rounded-full bg-[#0B1528] px-2 py-0.5 text-[10px] font-bold text-gray-500">tool</span>
                          )}
                        </div>

                        {skill.level !== null && (
                          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full border border-gray-900 bg-[#0B1528]">
                            <div
                              className="h-full rounded-full bg-[#E5A93C] transition-all duration-500"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        )}
                      </div>

                      <div className="mt-4 flex items-center justify-end gap-3 border-t border-gray-800/40 pt-2 opacity-40 transition-opacity group-hover:opacity-100">
                        <button onClick={() => handleEditOpen(skill)} className="text-[11px] font-semibold text-gray-400 hover:text-[#E5A93C]">Edit</button>
                        <span className="text-xs text-gray-800">|</span>
                        <button onClick={() => handleDelete(skill.id)} className="text-[11px] font-semibold text-red-500 hover:text-red-400">Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── MODAL ── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-lg border border-gray-800 bg-[#111E35] p-6 shadow-2xl">

            <div className="mb-5 flex items-center justify-between border-b border-gray-800 pb-3">
              <h2 className="text-lg font-bold tracking-wide text-white">
                {editingId !== null ? 'Edit Skill / Tool' : 'Add Skill / Tool'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="rounded p-1 text-gray-400 hover:bg-[#0B1528] hover:text-white">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. TypeScript, Docker, PostgreSQL"
                  className="mt-1.5 block w-full rounded-md border border-gray-700 bg-[#0B1528] px-3 py-2 text-sm text-white placeholder-gray-600 focus:border-[#E5A93C] focus:outline-none focus:ring-1 focus:ring-[#E5A93C]"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="mt-1.5 block w-full rounded-md border border-gray-700 bg-[#0B1528] px-3 py-2 text-sm text-white focus:border-[#E5A93C] focus:outline-none focus:ring-1 focus:ring-[#E5A93C]"
                >
                  {ALL_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}{isToolCategory(cat) ? ' — icon card (no level)' : ' — progress bar'}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-[10px] text-gray-600">
                  {isToolCategory(formData.category)
                    ? 'Appears as an icon card on the right pane. No level needed.'
                    : 'Renders as a progress bar on the left pane.'}
                </p>
              </div>

              {/* Level — hidden for tool categories */}
              {!isToolCategory(formData.category) && (
                <div>
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">Proficiency Level *</label>
                    <span className="text-xs font-bold text-[#E5A93C]">{formData.level ?? 0}%</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={formData.level ?? 80}
                    onChange={(e) => setFormData({ ...formData, level: Number(e.target.value) })}
                    className="mt-2 h-1.5 w-full cursor-pointer rounded-lg bg-[#0B1528] accent-[#E5A93C]"
                  />
                  <div className="mt-1 flex justify-between text-[10px] font-medium text-gray-500">
                    <span>Familiar</span><span>Proficient</span><span>Expert</span>
                  </div>
                </div>
              )}

              {/* Icon Upload */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Icon Image
                  <span className="ml-1 font-normal normal-case text-gray-600">(optional)</span>
                </label>

                {/* Preview — shows either the newly selected file or the existing DB icon */}
                {iconPreview && (
                  <div className="mt-2 flex items-center gap-3">
                    <img
                      src={iconPreview}
                      alt="Icon preview"
                      className="h-12 w-12 rounded-lg border border-gray-700 object-contain bg-[#0B1528] p-1"
                    />
                    <button
                      type="button"
                      onClick={clearIcon}
                      className="text-[11px] font-semibold text-red-400 hover:text-red-300"
                    >
                      Remove icon
                    </button>
                  </div>
                )}

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-gray-700 bg-[#0B1528] px-4 py-3 text-sm text-gray-400 transition-colors hover:border-[#E5A93C] hover:text-[#E5A93C]"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  {iconFile ? iconFile.name : 'Click to upload icon (PNG, SVG, WebP)'}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/svg+xml,image/webp,image/jpeg"
                  onChange={handleIconChange}
                  className="hidden"
                />
                <p className="mt-1 text-[10px] text-gray-600">
                  Uploaded to Cloudinary. Max 2MB recommended. PNG or SVG for best quality.
                </p>
              </div>

              {/* Sort Order */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Sort Order <span className="font-normal normal-case text-gray-600">(lower = first)</span>
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.sortOrder}
                  onChange={(e) => setFormData({ ...formData, sortOrder: Number(e.target.value) })}
                  className="mt-1.5 block w-full rounded-md border border-gray-700 bg-[#0B1528] px-3 py-2 text-sm text-white focus:border-[#E5A93C] focus:outline-none focus:ring-1 focus:ring-[#E5A93C]"
                />
              </div>

              {/* Actions */}
              <div className="mt-6 flex items-center justify-end gap-3 border-t border-gray-800 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-md border border-gray-700 bg-[#0B1528] px-4 py-1.5 text-sm font-medium text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="inline-flex items-center gap-2 rounded-md bg-[#E5A93C] px-5 py-1.5 text-sm font-bold text-[#0B1528] hover:bg-[#d4992b] disabled:opacity-50"
                >
                  {actionLoading && (
                    <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#0B1528] border-t-transparent" />
                  )}
                  {editingId !== null ? 'Save Changes' : 'Add Skill'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}