// src/pages/admin/AdminContact.tsx
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  fetchContactMessages,
  markMessageAsRead,
  deleteContactMessage,
  clearContactError,
  type ContactMessage,
} from "../../store/slices/contactSlice";

export default function AdminContact() {
  const dispatch = useAppDispatch();
  const { messages, loading, error } = useAppSelector((state) => state.contact);

  // Structural UI Layout States
  const [filterUnread, setFilterUnread] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  // Fetch standard inbox content arrays upon setting up layouts
  useEffect(() => {
    dispatch(fetchContactMessages(filterUnread));
  }, [dispatch, filterUnread]);

  // Handle reporting error messages gracefully via hot-toast banners
  useEffect(() => {
    if (error) {
      toast.error(error, { id: "contact-error" });
      dispatch(clearContactError());
    }
  }, [error, dispatch]);

  // Expand and process message inspection tracking workflows
  const handleViewMessage = async (message: ContactMessage) => {
    setSelectedMessage(message);
    
    // Automatically trigger server update payload if the communication marker is currently unread
    if (!message.isRead) {
      try {
        await dispatch(markMessageAsRead(message.id)).unwrap();
        // Update local reading tracking pointer state cleanly
        setSelectedMessage({ ...message, isRead: true });
      } catch {
        // Fallback error traps handled gracefully inside the slice state interceptor
      }
    }
  };

  // Process message extraction purging sequences via toast notifications
  const handleDelete = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering open view overlay events unexpectedly
    if (!window.confirm("Are you sure you want to permanently delete this message record?")) return;

    if (selectedMessage?.id === id) {
      setSelectedMessage(null);
    }

    const deletePromise = dispatch(deleteContactMessage(id)).unwrap();
    await toast.promise(deletePromise, {
      loading: "Purging thread data...",
      success: "Message removed from server logs.",
      error: "Could not drop message thread.",
    });
  };

  const unreadCount = messages.filter((m) => !m.isRead).length;

  return (
    <div className="space-y-6">
      {/* Management Deck Header Layout */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Inbound Message Center</h1>
          <p className="text-sm text-gray-400">Review, address, and manage communications delivered via your public portfolio contact forms.</p>
        </div>

        {/* Filter Selection Segment controls */}
        <div className="inline-flex rounded-md bg-[#111E35] p-1 border border-gray-800/80 shrink-0">
          <button
            onClick={() => setFilterUnread(false)}
            className={`rounded-md px-4 py-1.5 text-xs font-bold transition-all ${
              !filterUnread
                ? "bg-[#E5A93C] text-[#0B1528]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            All Threads ({filterUnread ? messages.length + unreadCount : messages.length})
          </button>
          <button
            onClick={() => setFilterUnread(true)}
            className={`rounded-md px-4 py-1.5 text-xs font-bold transition-all ${
              filterUnread
                ? "bg-[#E5A93C] text-[#0B1528]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Unread Only ({unreadCount})
          </button>
        </div>
      </div>

      <hr className="border-gray-800/60" />

      {/* Primary Workspace Content Board */}
      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-800 border-t-[#E5A93C]" />
        </div>
      ) : messages.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-800 p-12 text-center bg-[#111E35]/20">
          <p className="text-gray-400 text-sm">
            {filterUnread ? "No unread communications waiting." : "Your portfolio correspondence folder is empty."}
          </p>
        </div>
      ) : (
        /* Message Rows Structural Workspace Matrix */
        <div className="overflow-hidden rounded-lg border border-gray-800/80 bg-[#111E35] shadow-xl">
          <div className="divide-y divide-gray-800/60">
            {messages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => handleViewMessage(msg)}
                className={`flex flex-col gap-3 p-5 transition-all hover:bg-[#0B1528]/40 cursor-pointer md:flex-row md:items-center md:justify-between ${
                  !msg.isRead ? "border-l-2 border-l-[#E5A93C] bg-[#E5A93C]/[0.02]" : ""
                }`}
              >
                {/* Sender Information & Subject Metadata Block */}
                <div className="flex-1 space-y-1 min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className={`text-sm font-bold truncate ${!msg.isRead ? "text-[#E5A93C]" : "text-white"}`}>
                      {msg.name}
                    </span>
                    <span className="text-xs text-gray-500 truncate hidden sm:inline">
                      &lt;{msg.email}&gt;
                    </span>
                    {!msg.isRead && (
                      <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#E5A93C]" />
                    )}
                  </div>
                  <div className="text-sm font-medium text-gray-300 truncate">
                    {msg.subject}
                  </div>
                  <p className="text-xs text-gray-400/80 line-clamp-1 leading-relaxed">
                    {msg.message}
                  </p>
                </div>

                {/* Handling Workspace Actions Context Tray */}
                <div className="flex items-center justify-between gap-4 shrink-0 md:justify-end">
                  <span className="text-xs text-gray-500 font-medium">
                    {new Date(msg.createdAt).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                  <button
                    onClick={(e) => handleDelete(msg.id, e)}
                    className="rounded p-1.5 text-gray-500 hover:bg-[#0B1528] hover:text-red-400 transition-colors"
                    title="Purge message logs"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── INTERACTIVE SLIDING INSPECTION DRAWER MODAL OVERLAY ──────────── */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 px-4 backdrop-blur-sm">
          <div className="h-full w-full max-w-xl border-l border-gray-800 bg-[#111E35] p-6 shadow-2xl flex flex-col justify-between animate-slide-in">
            <div>
              {/* Drawer Top Navigation bar Control Deck */}
              <div className="mb-6 flex items-center justify-between border-b border-gray-800 pb-4">
                <div className="space-y-0.5">
                  <h2 className="text-lg font-bold text-white tracking-wide">Communication Blueprint</h2>
                  <p className="text-xs text-gray-400 font-medium">ID Reference Marker: #{selectedMessage.id}</p>
                </div>
                <button
                  onClick={() => setSelectedMessage(null)}
                  className="rounded p-1 text-gray-400 hover:bg-[#0B1528] hover:text-white"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Comprehensive Meta-Data Information Breakdown Container */}
              <div className="space-y-4 text-sm bg-[#0B1528]/50 p-4 rounded-md border border-gray-800/80">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-500">Inbound Origin (Sender)</span>
                  <span className="font-bold text-white text-base">{selectedMessage.name}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-500">Electronic Reply Endpoint (Email)</span>
                  <a href={`mailto:${selectedMessage.email}`} className="text-[#E5A93C] hover:underline font-semibold font-mono">
                    {selectedMessage.email}
                  </a>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-500">Subject Intent Classification</span>
                  <span className="font-semibold text-gray-200">{selectedMessage.subject}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-500">Timestamp Logging Sequence</span>
                  <span className="text-gray-400 font-medium">
                    {new Date(selectedMessage.createdAt).toLocaleString(undefined, {
                      dateStyle: "full",
                      timeStyle: "medium",
                    })}
                  </span>
                </div>
              </div>

              {/* Message Payload Body Section */}
              <div className="mt-6 space-y-2">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 pl-1">Delivered Statement / Message Body</span>
                <div className="rounded-md border border-gray-800 bg-[#0B1528] p-5 text-gray-200 text-sm leading-relaxed overflow-y-auto max-h-[32vh] whitespace-pre-wrap font-sans select-text">
                  {selectedMessage.message}
                </div>
              </div>
            </div>

            {/* Bottom Actions Tray Controls */}
            <div className="mt-6 flex items-center justify-between border-t border-gray-800 pt-4">
              <button
                onClick={(e) => {
                  const id = selectedMessage.id;
                  setSelectedMessage(null);
                  handleDelete(id, e);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-300 transition-colors bg-red-950/20 px-3 py-2 rounded-md border border-red-900/40"
              >
                Purge Record
              </button>
              
              <a
                href={`mailto:${selectedMessage.email}?subject=RE: ${encodeURIComponent(selectedMessage.subject)}`}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#E5A93C] px-5 py-2 text-sm font-bold text-[#0B1528] transition-all hover:bg-[#d4992b]"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                </svg>
                Compose Reply
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}