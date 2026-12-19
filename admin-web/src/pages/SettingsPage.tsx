import React, { useState } from 'react';
import { Save, RotateCcw, Shield, Sliders } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, resetDemoData } = useAdmin();
  const [form, setForm] = useState(settings);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
  };

  return (
    <form onSubmit={handleSave} className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        {/* Account Card */}
        <section className="rounded-card border border-agri-border bg-agri-surface p-6 shadow-card">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-agri-primary-soft text-agri-primary">
              <Shield className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-agri-text">Coordinator Account</h2>
              <p className="text-xs text-agri-muted">Displayed on published market advisories and logs</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Full Name</label>
              <input
                type="text"
                value={form.adminName}
                onChange={(e) => setForm({ ...form, adminName: e.target.value })}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3.5 py-2.5 text-sm font-medium text-agri-text outline-none focus:border-agri-primary focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Email Address</label>
              <input
                type="email"
                value={form.adminEmail}
                onChange={(e) => setForm({ ...form, adminEmail: e.target.value })}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3.5 py-2.5 text-sm font-medium text-agri-text outline-none focus:border-agri-primary focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Role / Designation</label>
              <input
                type="text"
                value={form.roleTitle}
                onChange={(e) => setForm({ ...form, roleTitle: e.target.value })}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3.5 py-2.5 text-sm font-medium text-agri-text outline-none focus:border-agri-primary focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Default Service Area</label>
              <input
                type="text"
                value={form.municipality}
                onChange={(e) => setForm({ ...form, municipality: e.target.value })}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3.5 py-2.5 text-sm font-medium text-agri-text outline-none focus:border-agri-primary focus:bg-white"
              />
            </div>
          </div>
        </section>

        {/* System Thresholds */}
        <section className="rounded-card border border-agri-border bg-agri-surface p-6 shadow-card">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-agri-amber-soft text-agri-amber-text">
              <Sliders className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-agri-text">Spoilage & Offline Sync Parameters</h2>
              <p className="text-xs text-agri-muted">Controls alerts and mobile offline cache staleness</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">
                High Spoilage-Risk Threshold (Days)
              </label>
              <input
                type="number"
                min={1}
                max={14}
                value={form.spoilageThresholdDays}
                onChange={(e) =>
                  setForm({ ...form, spoilageThresholdDays: parseInt(e.target.value, 10) || 4 })
                }
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3.5 py-2.5 text-sm font-semibold text-agri-text outline-none focus:border-agri-primary"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">
                Offline Price Cache Validity (Hours)
              </label>
              <input
                type="number"
                min={12}
                max={168}
                value={form.offlineCacheExpiryHours}
                onChange={(e) =>
                  setForm({ ...form, offlineCacheExpiryHours: parseInt(e.target.value, 10) || 72 })
                }
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3.5 py-2.5 text-sm font-semibold text-agri-text outline-none focus:border-agri-primary"
              />
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-agri-border bg-agri-canvas px-4 py-3">
              <div>
                <p className="text-sm font-bold text-agri-text">Auto-flag Grade C batches</p>
                <p className="text-xs text-agri-muted">
                  Highlight incoming Grade C scans on the Overview Spoilage Watch card
                </p>
              </div>
              <input
                type="checkbox"
                checked={form.autoFlagGradeC}
                onChange={(e) => setForm({ ...form, autoFlagGradeC: e.target.checked })}
                className="h-5 w-5 accent-agri-primary"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-agri-border bg-agri-canvas px-4 py-3">
              <div>
                <p className="text-sm font-bold text-agri-text">Weekly Price Digest Sync</p>
                <p className="text-xs text-agri-muted">
                  Bundle updated Pangasinan ₱/kg snapshots whenever farmers reconnect
                </p>
              </div>
              <input
                type="checkbox"
                checked={form.pushPriceDigest}
                onChange={(e) => setForm({ ...form, pushPriceDigest: e.target.checked })}
                className="h-5 w-5 accent-agri-primary"
              />
            </label>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-agri-primary px-5 py-2.5 text-xs font-bold text-white hover:bg-agri-primary-hover"
            >
              <Save className="h-4 w-4" />
              Save Configuration
            </button>
          </div>
        </section>
      </div>

      {/* Prototype Controls */}
      <div className="space-y-4">
        <div className="rounded-card border border-agri-border bg-agri-surface p-6 shadow-card">
          <h2 className="text-base font-bold text-agri-text">Prototype Utilities</h2>
          <p className="mt-1 text-xs leading-relaxed text-agri-muted">
            All changes in this Admin Console run interactively in-memory for UI/UX review. Restore original Pangasinan mock datasets anytime.
          </p>
          <button
            type="button"
            onClick={() => {
              resetDemoData();
              setForm(settings);
            }}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-agri-border bg-agri-canvas px-4 py-2.5 text-xs font-bold text-agri-text transition hover:border-agri-primary hover:text-agri-primary"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Prototype Mock Data
          </button>
        </div>

        <div className="rounded-card border border-agri-primary/25 bg-agri-primary-soft p-5">
          <p className="text-xs font-extrabold uppercase tracking-wide text-agri-primary">
            Design Tokens Synced
          </p>
          <p className="mt-1 text-xs leading-relaxed text-agri-text">
            Admin Web shares the exact Forest Green (`#2D5A27`), Light Beige (`#F5F2EB`), Soft Cream (`#FDFBF7`), Harvest Amber (`#D9822B`), and Terracotta Red (`#C04A3A`) palette with the Farmer Mobile App.
          </p>
        </div>
      </div>
    </form>
  );
};
