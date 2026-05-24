// src/components/Contact.tsx
import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { submitContactMessage } from "../../store/slices/contactSlice";
import toast from "react-hot-toast"; // Import the toast engine

export default function Contact() {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.contact || { loading: false });

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    projectType: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Leverage toast.promise to manage loading, success, and error UI dynamically
    toast.promise(
      dispatch(submitContactMessage(formData)).unwrap(),
      {
        loading: 'Transmitting message...',
        success: () => {
          // Reset form keys smoothly upon successful submission
          setFormData({ firstName: "", lastName: "", email: "", projectType: "", message: "" });
          return 'Message sent successfully! 🚀';
        },
        error: (err) => {
          return `${err || 'Failed to send message. Please try again.'}`;
        },
      },
      {
        // Custom styling to match your dark, enterprise dashboard theme palette
        style: {
          minWidth: '250px',
          background: '#13223C',
          color: '#fff',
          border: '1px border rgba(31, 41, 55, 0.8)',
          fontSize: '12px',
          fontWeight: 600,
        },
        success: {
          duration: 4000,
          iconTheme: {
            primary: '#D9B929', // Matching your yellow branding color code accent
            secondary: '#0B1528',
          },
        },
      }
    );
  };

  return (
    <section id="contact" className="w-full bg-[#0E1B30] px-6 py-20 md:px-12 lg:px-24 text-white relative overflow-hidden">
      
      {/* Upper absolute accent badge */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="rounded-full font-serif bg-[#0B1528] border border-gray-800 px-6 py-2 text-[11px] font-black tracking-wider uppercase whitespace-nowrap text-gray-400">
          Let's work together &rarr;
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl space-y-14 relative z-10">
        
        {/* ── SECTION HEADER ARCHITECTURE ── */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-[2px] w-6 bg-[#1E40AF]" />
            <span className="text-xs font-black uppercase tracking-widest text-gray-400">
              Get In Touch
            </span>
          </div>
          <h2 className="text-4xl font-serif font-black tracking-tight text-white sm:text-5xl">
            Let's Build<span className="block">Something Great.</span>
          </h2>
          <p className="max-w-md text-xs font-semibold leading-relaxed text-gray-400 pt-1">
            Have a project in mind? I'd love to hear about it. Send me a message and I'll get back to you within 24 hours.
          </p>
        </div>

        {/* ── MAIN SPLIT RESPONSIVE LAYOUT GRID ── */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          
          {/* LEFT SIDE: FORM MODULE */}
          <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
            
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="firstName" className="block text-[10px] font-black uppercase tracking-wider text-gray-400">
                  First name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  className="w-full h-11 bg-[#13223C] border border-gray-800/80 rounded-lg px-4 text-xs font-medium text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="lastName" className="block text-[10px] font-black uppercase tracking-wider text-gray-400">
                  Last name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  className="w-full h-11 bg-[#13223C] border border-gray-800/80 rounded-lg px-4 text-xs font-medium text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-[10px] font-black uppercase tracking-wider text-gray-400">
                Email address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="john@company.com"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full h-11 bg-[#13223C] border border-gray-800/80 rounded-lg px-4 text-xs font-medium text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="projectType" className="block text-[10px] font-black uppercase tracking-wider text-gray-400">
                Project type
              </label>
              <input
                type="text"
                id="projectType"
                name="projectType"
                placeholder="e.g. E-commerce website, Mobile app..."
                value={formData.projectType}
                onChange={handleInputChange}
                className="w-full h-11 bg-[#13223C] border border-gray-800/80 rounded-lg px-4 text-xs font-medium text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="block text-[10px] font-black uppercase tracking-wider text-gray-400">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me about your project, timeline, and budget..."
                value={formData.message}
                onChange={handleInputChange}
                required
                className="w-full bg-[#13223C] border border-gray-800/80 rounded-lg p-4 text-xs font-medium text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#D9B929] px-8 text-xs font-black text-[#0B1528] shadow-md transition-all hover:bg-[#ebd052] disabled:opacity-50 active:scale-[0.98]"
              >
                {loading ? "Sending..." : "Send message +"}
              </button>
            </div>
          </form>

          {/* RIGHT SIDE: CONNECTIONS CHANNELS */}
          <div className="space-y-6 lg:col-span-5 lg:pl-4">
            <div className="space-y-1">
              <h3 className="text-sm font-black tracking-wide text-white font-serif">Let's connect</h3>
              <p className="text-[11px] font-medium leading-normal text-gray-400 max-w-xs">
                Prefer a quick chat? Reach out directly through any of these channels. I'm always happy to discuss new opportunities.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-4 rounded-xl border border-gray-800/40 bg-[#13223C]/50 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1D2E4D] text-xs text-gray-400">✉</div>
                <div className="space-y-0.5">
                  <span className="block text-[9px] font-black uppercase tracking-wider text-gray-500">Email</span>
                  <a href="mailto:dennis@email.com" className="block text-xs font-bold text-gray-200 hover:underline">
                    akilicode2@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-gray-800/40 bg-[#13223C]/50 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1D2E4D] text-xs text-gray-400">📞</div>
                <div className="space-y-0.5">
                  <span className="block text-[9px] font-black uppercase tracking-wider text-gray-500">Phone / WhatsApp</span>
                  <a href="tel:+254700000000" className="block text-xs font-bold text-gray-200 hover:underline">
                    +254 705 806 889
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-gray-800/40 bg-[#13223C]/50 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1D2E4D] text-xs text-gray-400">📍</div>
                <div className="space-y-0.5">
                  <span className="block text-[9px] font-black uppercase tracking-wider text-gray-500">Location</span>
                  <span className="block text-xs font-bold text-gray-300">
                    Nairobi, Kenya - Remote 
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <span className="block text-[9px] font-black uppercase tracking-wider text-gray-500">Follow me</span>
              <div className="flex items-center gap-2">
                {["GH", "LI", "TW", "IG"].map((handle) => (
                  <a
                    key={handle}
                    href={`https://${handle.toLowerCase()}.com`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-800 bg-[#13223C]/40 text-[10px] font-bold text-gray-400 transition-colors hover:border-gray-500 hover:text-white"
                  >
                    {handle}
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}