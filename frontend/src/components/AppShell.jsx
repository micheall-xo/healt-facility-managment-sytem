import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function AppShell({ title, subtitle, children }) {
  const { user, logout } = useAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);

    try {
      await logout();
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <div className="min-h-screen px-4 py-5 md:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="panel relative mb-6 overflow-hidden px-6 py-7 md:px-8">
          <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-violet-500/10 to-transparent" />
          <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-violet-300/25 blur-3xl" />

          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-violet-800">
                St Luke Hospital, Musanze
              </p>
              <h1 className="font-display text-4xl text-slate-900 md:text-5xl">{title}</h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 md:text-base">{subtitle}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="rounded-3xl border border-white/80 bg-white/70 px-5 py-4 backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Signed in</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{user?.name}</p>
                <p className="text-sm text-slate-500">@{user?.username}</p>
              </div>

              <button
                type="button"
                onClick={handleSignOut}
                disabled={isSigningOut}
                className="btn-secondary min-w-32"
              >
                {isSigningOut ? "Signing out..." : "Sign out"}
              </button>
            </div>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
