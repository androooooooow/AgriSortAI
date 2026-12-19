import React, { useState } from 'react';
import { Sprout, Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export const LoginPage: React.FC = () => {
  const { login } = useAdmin();
  const [email, setEmail] = useState('admin@agrisort.ph');
  const [password, setPassword] = useState('••••••••••••');
  const [remember, setRemember] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-agri-canvas px-4 py-12">
      <div className="w-full max-w-md rounded-card border border-agri-border bg-agri-surface p-8 shadow-card">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-agri-primary text-white shadow-sm">
            <Sprout className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-agri-text">AgriSort AI Admin</h1>
          <p className="mt-1.5 text-sm text-agri-muted">
            Post-harvest grading & fair-market console for Mangaldan, Pangasinan
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-agri-muted">
              Coordinator Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-agri-muted" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas py-2.5 pl-10 pr-4 text-sm font-medium text-agri-text outline-none transition focus:border-agri-primary focus:bg-white focus:ring-2 focus:ring-agri-primary/15"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-agri-muted">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-agri-muted" />
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas py-2.5 pl-10 pr-4 text-sm font-medium text-agri-text outline-none transition focus:border-agri-primary focus:bg-white focus:ring-2 focus:ring-agri-primary/15"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-agri-muted">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-agri-border accent-agri-primary"
              />
              Keep me signed in
            </label>
            <span className="text-xs font-semibold text-agri-primary">Prototype Mode</span>
          </div>

          <button
            type="submit"
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-agri-primary px-4 py-3 text-sm font-bold text-white transition hover:bg-agri-primary-hover focus:outline-none focus:ring-2 focus:ring-agri-primary/30"
          >
            Sign In to Dashboard
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-agri-border bg-agri-canvas px-3.5 py-2.5 text-xs text-agri-muted">
          <ShieldCheck className="h-4 w-4 shrink-0 text-agri-sage" />
          <span>Demo credentials are prefilled. Click Sign In to enter the interactive console.</span>
        </div>
      </div>
    </div>
  );
};
