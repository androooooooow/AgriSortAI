import React, { useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, TrendingUp, TrendingDown, Search } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { CropType, CropVariant, GradeType, MarketPriceEntry } from '../types';
import { GradeBadge } from '../components/Badges';
import { Modal } from '../components/Modal';

const VARIANT_OPTIONS: Record<CropType, CropVariant[]> = {
  Palay: ['Dry Palay', 'Fresh Palay'],
  Corn: ['Yellow Corn', 'White Corn'],
};

const EMPTY_FORM: Omit<MarketPriceEntry, 'id'> = {
  crop: 'Palay',
  variant: 'Dry Palay',
  grade: 'Grade A',
  minPrice: 24.5,
  maxPrice: 26.0,
  market: 'Mangaldan Public Trading Post',
  effectiveDate: '2026-12-19',
  trendPercent: 2.5,
  notes: '',
};

export const PriceManagerPage: React.FC = () => {
  const { prices, addPrice, updatePrice, deletePrice } = useAdmin();
  const [cropFilter, setCropFilter] = useState<'All' | CropType>('All');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<MarketPriceEntry, 'id'>>(EMPTY_FORM);

  const filtered = useMemo(() => {
    return prices.filter((p) => {
      if (cropFilter !== 'All' && p.crop !== cropFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          p.variant.toLowerCase().includes(q) ||
          p.market.toLowerCase().includes(q) ||
          p.grade.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [prices, cropFilter, search]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (entry: MarketPriceEntry) => {
    setEditingId(entry.id);
    setForm({
      crop: entry.crop,
      variant: entry.variant,
      grade: entry.grade,
      minPrice: entry.minPrice,
      maxPrice: entry.maxPrice,
      market: entry.market,
      effectiveDate: entry.effectiveDate,
      trendPercent: entry.trendPercent,
      notes: entry.notes,
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updatePrice({ ...form, id: editingId });
    } else {
      addPrice(form);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-card border border-agri-border bg-agri-surface p-4 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(['All', 'Palay', 'Corn'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setCropFilter(tab)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                cropFilter === tab
                  ? 'bg-agri-primary text-white'
                  : 'border border-agri-border bg-agri-canvas text-agri-muted hover:text-agri-text'
              }`}
            >
              {tab === 'All' ? `All Crops (${prices.length})` : tab}
            </button>
          ))}
        </div>

        <div className="flex flex-1 items-center justify-end gap-3">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-agri-muted" />
            <input
              type="search"
              placeholder="Search variant, trading post..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-agri-border bg-agri-canvas py-2 pl-9 pr-3 text-sm text-agri-text outline-none focus:border-agri-primary focus:bg-white"
            />
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-agri-primary px-4 py-2.5 text-xs font-bold text-white transition hover:bg-agri-primary-hover"
          >
            <Plus className="h-4 w-4" />
            Add Price Entry
          </button>
        </div>
      </div>

      {/* Disclaimer Banner */}
      <div className="rounded-xl border border-agri-amber/35 bg-agri-amber-soft px-4 py-3 text-xs font-medium text-agri-amber-text">
        Published rates sync to farmers&apos; mobile devices as <strong>dated indicative market guidance</strong> (not guaranteed buying prices).
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-card border border-agri-border bg-agri-surface shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-agri-border bg-agri-canvas/80 text-xs font-bold uppercase tracking-wide text-agri-muted">
                <th className="px-5 py-3.5">Crop & Variant</th>
                <th className="px-4 py-3.5">Grade</th>
                <th className="px-4 py-3.5">Indicative Range (₱/kg)</th>
                <th className="px-4 py-3.5">Weekly Trend</th>
                <th className="px-4 py-3.5">Trading Post / Market</th>
                <th className="px-4 py-3.5">Effective Date</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-agri-border">
              {filtered.map((item) => {
                const isUp = item.trendPercent >= 0;
                return (
                  <tr key={item.id} className="transition hover:bg-agri-canvas/50">
                    <td className="px-5 py-4">
                      <p className="font-bold text-agri-text">{item.variant}</p>
                      <p className="text-xs text-agri-muted">{item.crop}</p>
                    </td>
                    <td className="px-4 py-4">
                      <GradeBadge grade={item.grade} />
                    </td>
                    <td className="px-4 py-4 font-extrabold text-agri-primary">
                      ₱{item.minPrice.toFixed(2)} – ₱{item.maxPrice.toFixed(2)}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          isUp
                            ? 'bg-agri-sage-soft text-agri-primary'
                            : 'bg-agri-red-soft text-agri-red-text'
                        }`}
                      >
                        {isUp ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                        {isUp ? '+' : ''}
                        {item.trendPercent.toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-semibold text-agri-text">{item.market}</p>
                      {item.notes && <p className="max-w-xs truncate text-xs text-agri-muted">{item.notes}</p>}
                    </td>
                    <td className="px-4 py-4 text-xs font-semibold text-agri-muted">{item.effectiveDate}</td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          aria-label={`Edit ${item.variant} ${item.grade}`}
                          className="rounded-lg border border-agri-border bg-agri-canvas p-2 text-agri-muted transition hover:border-agri-primary hover:text-agri-primary"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deletePrice(item.id)}
                          aria-label={`Delete ${item.variant} ${item.grade}`}
                          className="rounded-lg border border-agri-border bg-agri-canvas p-2 text-agri-muted transition hover:border-agri-red hover:text-agri-red"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-sm text-agri-muted">
                    No market price entries match your filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Fair-Market Price Entry' : 'Add Fair-Market Price Entry'}
        subtitle="Set indicative ₱/kg buying range for Pangasinan farmers."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Crop</label>
              <select
                value={form.crop}
                onChange={(e) => {
                  const nextCrop = e.target.value as CropType;
                  setForm({
                    ...form,
                    crop: nextCrop,
                    variant: VARIANT_OPTIONS[nextCrop][0],
                  });
                }}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2.5 text-sm font-semibold text-agri-text outline-none focus:border-agri-primary"
              >
                <option value="Palay">Palay</option>
                <option value="Corn">Corn</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Variant</label>
              <select
                value={form.variant}
                onChange={(e) => setForm({ ...form, variant: e.target.value as CropVariant })}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2.5 text-sm font-semibold text-agri-text outline-none focus:border-agri-primary"
              >
                {VARIANT_OPTIONS[form.crop].map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Grade</label>
              <select
                value={form.grade}
                onChange={(e) => setForm({ ...form, grade: e.target.value as GradeType })}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2.5 text-sm font-semibold text-agri-text outline-none focus:border-agri-primary"
              >
                <option value="Grade A">Grade A</option>
                <option value="Grade B">Grade B</option>
                <option value="Grade C">Grade C</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Min Price (₱/kg)</label>
              <input
                type="number"
                step="0.1"
                required
                value={form.minPrice}
                onChange={(e) => setForm({ ...form, minPrice: parseFloat(e.target.value) || 0 })}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2.5 text-sm font-semibold text-agri-text outline-none focus:border-agri-primary"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Max Price (₱/kg)</label>
              <input
                type="number"
                step="0.1"
                required
                value={form.maxPrice}
                onChange={(e) => setForm({ ...form, maxPrice: parseFloat(e.target.value) || 0 })}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2.5 text-sm font-semibold text-agri-text outline-none focus:border-agri-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold text-agri-muted">Trading Post / Market</label>
              <input
                type="text"
                required
                value={form.market}
                onChange={(e) => setForm({ ...form, market: e.target.value })}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2.5 text-sm text-agri-text outline-none focus:border-agri-primary"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Effective Date</label>
              <input
                type="date"
                required
                value={form.effectiveDate}
                onChange={(e) => setForm({ ...form, effectiveDate: e.target.value })}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2.5 text-sm text-agri-text outline-none focus:border-agri-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">7D Trend (%)</label>
              <input
                type="number"
                step="0.1"
                value={form.trendPercent}
                onChange={(e) => setForm({ ...form, trendPercent: parseFloat(e.target.value) || 0 })}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2.5 text-sm text-agri-text outline-none focus:border-agri-primary"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold text-agri-muted">Quality & Moisture Notes</label>
              <input
                type="text"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="e.g., Clean 13–14% moisture"
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2.5 text-sm text-agri-text outline-none focus:border-agri-primary"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-agri-border pt-4">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-agri-border bg-agri-canvas px-4 py-2.5 text-xs font-bold text-agri-muted hover:text-agri-text"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-agri-primary px-5 py-2.5 text-xs font-bold text-white hover:bg-agri-primary-hover"
            >
              {editingId ? 'Save Changes' : 'Publish Price'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
