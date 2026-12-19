import React, { useState } from 'react';
import { Pencil, Clock, Droplets, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { CropType, GradingRule } from '../types';
import { Modal } from '../components/Modal';

export const GradingRulesPage: React.FC = () => {
  const { rules, updateRule } = useAdmin();
  const [cropTab, setCropTab] = useState<'All' | CropType>('All');
  const [editingRule, setEditingRule] = useState<GradingRule | null>(null);

  const visibleRules = rules.filter((r) => (cropTab === 'All' ? true : r.crop === cropTab));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingRule) {
      updateRule(editingRule);
      setEditingRule(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-agri-border bg-agri-surface p-4 shadow-card">
        <div className="flex items-center gap-2">
          {(['All', 'Palay', 'Corn'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setCropTab(tab)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                cropTab === tab
                  ? 'bg-agri-primary text-white'
                  : 'border border-agri-border bg-agri-canvas text-agri-muted hover:text-agri-text'
              }`}
            >
              {tab === 'All' ? 'All Baselines' : `${tab} Rules`}
            </button>
          ))}
        </div>
        <p className="text-xs font-medium text-agri-muted">
          Adjusting baselines updates AI shelf-life countdowns & Ready-to-Sell verdicts on mobile sync.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleRules.map((rule) => (
          <div
            key={rule.id}
            className="flex flex-col justify-between rounded-card border border-agri-border bg-agri-surface p-5 shadow-card"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center rounded-full bg-agri-primary-soft px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-agri-primary">
                    {rule.crop}
                  </span>
                  <h2 className="mt-1.5 text-lg font-extrabold text-agri-text">{rule.condition}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingRule({ ...rule })}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-xs font-bold text-agri-text transition hover:border-agri-primary hover:text-agri-primary"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit Rule
                </button>
              </div>

              {/* Shelf-life baselines per grade */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-agri-primary/20 bg-agri-primary-soft/60 p-3">
                  <p className="text-[11px] font-bold text-agri-primary">Grade A</p>
                  <p className="mt-0.5 text-sm font-extrabold text-agri-text">{rule.gradeA_Days}</p>
                </div>
                <div className="rounded-xl border border-agri-amber/30 bg-agri-amber-soft p-3">
                  <p className="text-[11px] font-bold text-agri-amber-text">Grade B</p>
                  <p className="mt-0.5 text-sm font-extrabold text-agri-text">{rule.gradeB_Days}</p>
                </div>
                <div className="rounded-xl border border-agri-red/25 bg-agri-red-soft p-3">
                  <p className="text-[11px] font-bold text-agri-red-text">Grade C</p>
                  <p className="mt-0.5 text-sm font-extrabold text-agri-text">{rule.gradeC_Days}</p>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex items-start gap-2 text-agri-text">
                  <Droplets className="mt-0.5 h-4 w-4 shrink-0 text-agri-sage" />
                  <span>
                    <strong className="font-bold">Target Moisture:</strong> {rule.targetMoisture}
                  </span>
                </div>
                <div className="flex items-start gap-2 text-agri-text">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-agri-primary" />
                  <span>
                    <strong className="font-bold">Ready-to-Sell Criteria:</strong> {rule.readyToSellCriteria}
                  </span>
                </div>
                <div className="flex items-start gap-2 text-agri-muted">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-agri-amber" />
                  <span>
                    <strong className="font-semibold text-agri-text">Handling Advice:</strong>{' '}
                    {rule.dryingRecommendation}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-agri-border pt-3 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-agri-amber-text">
                <AlertTriangle className="h-3.5 w-3.5 text-agri-amber" />
                Spoilage alert fires at &le; {rule.spoilageAlertDays} days
              </span>
              <span className="font-semibold text-agri-sage">Active Model Rule</span>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={Boolean(editingRule)}
        onClose={() => setEditingRule(null)}
        title={editingRule ? `Edit Rule: ${editingRule.crop} (${editingRule.condition})` : 'Edit Rule'}
        subtitle="Customize shelf-life baselines and Ready-to-Sell criteria."
      >
        {editingRule && (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-agri-muted">Grade A Shelf-Life</label>
                <input
                  type="text"
                  required
                  value={editingRule.gradeA_Days}
                  onChange={(e) => setEditingRule({ ...editingRule, gradeA_Days: e.target.value })}
                  className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm font-semibold text-agri-text outline-none focus:border-agri-primary"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-agri-muted">Grade B Shelf-Life</label>
                <input
                  type="text"
                  required
                  value={editingRule.gradeB_Days}
                  onChange={(e) => setEditingRule({ ...editingRule, gradeB_Days: e.target.value })}
                  className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm font-semibold text-agri-text outline-none focus:border-agri-primary"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-agri-muted">Grade C Shelf-Life</label>
                <input
                  type="text"
                  required
                  value={editingRule.gradeC_Days}
                  onChange={(e) => setEditingRule({ ...editingRule, gradeC_Days: e.target.value })}
                  className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm font-semibold text-agri-text outline-none focus:border-agri-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-agri-muted">Target Moisture</label>
                <input
                  type="text"
                  required
                  value={editingRule.targetMoisture}
                  onChange={(e) => setEditingRule({ ...editingRule, targetMoisture: e.target.value })}
                  className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm text-agri-text outline-none focus:border-agri-primary"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-agri-muted">
                  Spoilage Alert Trigger (Days)
                </label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  required
                  value={editingRule.spoilageAlertDays}
                  onChange={(e) =>
                    setEditingRule({ ...editingRule, spoilageAlertDays: parseInt(e.target.value, 10) || 1 })
                  }
                  className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm text-agri-text outline-none focus:border-agri-primary"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Ready-to-Sell Criteria</label>
              <textarea
                rows={2}
                required
                value={editingRule.readyToSellCriteria}
                onChange={(e) => setEditingRule({ ...editingRule, readyToSellCriteria: e.target.value })}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm text-agri-text outline-none focus:border-agri-primary"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Drying / Storage Guidance</label>
              <textarea
                rows={2}
                required
                value={editingRule.dryingRecommendation}
                onChange={(e) => setEditingRule({ ...editingRule, dryingRecommendation: e.target.value })}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm text-agri-text outline-none focus:border-agri-primary"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-agri-border pt-4">
              <button
                type="button"
                onClick={() => setEditingRule(null)}
                className="rounded-xl border border-agri-border bg-agri-canvas px-4 py-2.5 text-xs font-bold text-agri-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-agri-primary px-5 py-2.5 text-xs font-bold text-white hover:bg-agri-primary-hover"
              >
                Save Baseline
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
