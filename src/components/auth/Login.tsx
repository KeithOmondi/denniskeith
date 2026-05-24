// src/features/auth/Login.tsx
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { loginAdmin } from "../../store/slices/authSlice";

interface LocationState {
  from?: {
    pathname: string;
  };
}

export default function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const locationState = location.state as LocationState;
  const fromPath = locationState?.from?.pathname || "/";

  const { loading, error, isAuthenticated } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Guard: If already authenticated via automatic background initialization, bounce straight to destination
  useEffect(() => {
    if (isAuthenticated) {
      navigate(fromPath, { replace: true });
    }
  }, [isAuthenticated, navigate, fromPath]);

  // Handle reporting error messages gracefully via hot-toast banners
  useEffect(() => {
    if (error) {
      toast.error(error, { id: "login-error" }); // Fixed ID avoids duplicate stacked toast alerts
    }
  }, [error]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !password) return;

    const resultAction = await dispatch(loginAdmin({ email, password }));

    if (loginAdmin.fulfilled.match(resultAction)) {
      toast.success("Welcome back! Redirecting to dashboard...");
      navigate(fromPath, { replace: true });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B1528] px-4 font-sans antialiased">
      <div className="w-full max-w-md rounded-lg border border-gray-800 bg-[#111E35] p-8 shadow-2xl md:p-10">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white">
            Admin Portal
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Sign in to manage your professional workspace
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@denniskeith.com"
              required
              disabled={loading}
              className="mt-2 block w-full rounded-md border border-gray-700 bg-[#0B1528] px-4 py-3 text-base text-white placeholder-gray-600 transition-colors focus:border-[#E5A93C] focus:outline-none focus:ring-1 focus:ring-[#E5A93C] disabled:opacity-50"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              disabled={loading}
              className="mt-2 block w-full rounded-md border border-gray-700 bg-[#0B1528] px-4 py-3 text-base text-white placeholder-gray-600 transition-colors focus:border-[#E5A93C] focus:outline-none focus:ring-1 focus:ring-[#E5A93C] disabled:opacity-50"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full rounded-md bg-[#E5A93C] py-3 text-center text-base font-bold text-[#0B1528] transition-all hover:bg-[#d4992b] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <svg className="h-5 w-5 animate-spin text-[#0B1528]" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Authenticating...</span>
              </div>
            ) : (
              "Sign In"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}