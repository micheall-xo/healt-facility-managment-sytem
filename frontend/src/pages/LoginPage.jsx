import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getErrorMessage } from "../lib/api.js";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, user, isCheckingSession } = useAuth();
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  if (isCheckingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="panel w-full max-w-md p-8 text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-pulse rounded-full bg-violet-100" />
          <h1 className="font-display text-3xl text-slate-900">Restoring session</h1>
          <p className="mt-3 text-sm text-slate-600">Checking for an active administrator session.</p>
        </div>
      </div>
    );
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setCredentials((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      await login(credentials);
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Unable to log in."));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen px-4 py-10 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="panel relative overflow-hidden px-7 py-8 md:px-10 md:py-12">
          <div className="absolute left-0 top-0 h-44 w-44 rounded-full bg-violet-300/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-violet-200/30 blur-3xl" />

          <div className="relative">
            <p className="mb-4 inline-flex rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-violet-800">
              St Luke Hospital · Musanze District
            </p>
            <h1 className="font-display text-5xl leading-tight text-slate-900 md:text-6xl">
              Employee management 
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
              Move staff records from the legacy PHP workflow into a modern React and Node.js system built
              for fast onboarding, department oversight, and day-to-day workforce updates.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <article className="hint-card">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Coverage</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">Surgery, maternity, outpatient</p>
              </article>
              <article className="hint-card">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Operations</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">Register, edit, filter, remove</p>
              </article>
              {/* <article className="hint-card">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Security</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">Mongo-backed sessions</p>
              </article> */}
            </div>
          </div>
        </section>

        <section className="panel px-7 py-8 md:px-8 md:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Administrator sign in</p>
          <h2 className="mt-3 font-display text-4xl text-slate-900">Access the staff registry</h2>
          {/* <p className="mt-3 text-sm leading-6 text-slate-600">
            Use the administrator account configured in the backend environment file.
          </p> */}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label>
              <span className="label">Username</span>
              <input
                className="field"
                type="text"
                name="username"
                value={credentials.username}
                onChange={handleChange}
                placeholder="admin"
                autoComplete="username"
                required
              />
            </label>

            <label>
              <span className="label">Password</span>
              <input
                className="field"
                type="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
            </label>

            {error ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full"
            >
              {isSubmitting ? "Signing in..." : "sign in"}
            </button>
          </form>

          <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm leading-6 text-slate-600">
            Default development credentials are set in <code>backend/.env.example</code>. Replace them before
            using the system in production.
          </div>
        </section>
      </div>
    </div>
  );
}
