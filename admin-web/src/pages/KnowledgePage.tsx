import React, { useState } from 'react';
import {
  Plus,
  Megaphone,
  BookOpen,
  Trash2,
  Smartphone,
  WifiOff,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { CropType, MarketAdvisory, OfflineFaqEntry } from '../types';
import { Modal } from '../components/Modal';

export const KnowledgePage: React.FC = () => {
  const {
    faqs,
    addFaq,
    toggleFaqActive,
    deleteFaq,
    advisories,
    addAdvisory,
    toggleAdvisoryActive,
  } = useAdmin();

  const [tab, setTab] = useState<'faqs' | 'advisories'>('faqs');
  const [faqModalOpen, setFaqModalOpen] = useState(false);
  const [advModalOpen, setAdvModalOpen] = useState(false);

  const [faqForm, setFaqForm] = useState<Omit<OfflineFaqEntry, 'id' | 'updatedAt'>>({
    category: 'Drying',
    crop: 'Palay',
    questionEn: '',
    questionTl: '',
    answerEn: '',
    answerTl: '',
    active: true,
  });

  const [advForm, setAdvForm] = useState<Omit<MarketAdvisory, 'id' | 'publishedAt'>>({
    title: '',
    crop: 'Palay',
    severity: 'info',
    message: '',
    targetArea: 'All Mangaldan Barangays',
    active: true,
  });

  const handleFaqSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addFaq(faqForm);
    setFaqForm({
      category: 'Drying',
      crop: 'Palay',
      questionEn: '',
      questionTl: '',
      answerEn: '',
      answerTl: '',
      active: true,
    });
    setFaqModalOpen(false);
  };

  const handleAdvSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAdvisory(advForm);
    setAdvForm({
      title: '',
      crop: 'Palay',
      severity: 'info',
      message: '',
      targetArea: 'All Mangaldan Barangays',
      active: true,
    });
    setAdvModalOpen(false);
  };

  const activeAdvisoryPreview = advisories.find((a) => a.active) ?? advisories[0];

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-agri-border bg-agri-surface p-4 shadow-card">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('faqs')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === 'faqs'
                ? 'bg-agri-primary text-white'
                : 'border border-agri-border bg-agri-canvas text-agri-muted hover:text-agri-text'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Offline Chatbot FAQs ({faqs.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('advisories')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === 'advisories'
                ? 'bg-agri-primary text-white'
                : 'border border-agri-border bg-agri-canvas text-agri-muted hover:text-agri-text'
            }`}
          >
            <Megaphone className="h-3.5 w-3.5" />
            Market Advisories ({advisories.length})
          </button>
        </div>

        <button
          type="button"
          onClick={() => (tab === 'faqs' ? setFaqModalOpen(true) : setAdvModalOpen(true))}
          className="inline-flex items-center gap-2 rounded-xl bg-agri-primary px-4 py-2.5 text-xs font-bold text-white hover:bg-agri-primary-hover"
        >
          <Plus className="h-4 w-4" />
          {tab === 'faqs' ? 'Add Offline FAQ' : 'Broadcast Advisory'}
        </button>
      </div>

      {tab === 'faqs' ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 rounded-xl border border-agri-border bg-agri-surface px-4 py-3 text-xs text-agri-muted">
            <WifiOff className="h-4 w-4 shrink-0 text-agri-amber" />
            <span>
              Active FAQs are bundled into the <strong>AgriSort Mobile Offline Pack</strong> so farmers can tap English or Tagalog answers even without signal.
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="flex flex-col justify-between rounded-card border border-agri-border bg-agri-surface p-5 shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-agri-primary-soft px-2.5 py-0.5 text-[11px] font-bold text-agri-primary">
                        {faq.category}
                      </span>
                      <span className="rounded-full border border-agri-border bg-agri-canvas px-2.5 py-0.5 text-[11px] font-semibold text-agri-muted">
                        {faq.crop}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleFaqActive(faq.id)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                          faq.active
                            ? 'bg-agri-sage-soft text-agri-primary'
                            : 'bg-agri-canvas text-agri-muted'
                        }`}
                      >
                        {faq.active ? 'Cached Offline' : 'Paused'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteFaq(faq.id)}
                        aria-label="Delete FAQ"
                        className="rounded-lg border border-agri-border p-1.5 text-agri-muted hover:border-agri-red hover:text-agri-red"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 space-y-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-agri-muted">English</p>
                      <p className="mt-0.5 text-sm font-bold text-agri-text">{faq.questionEn}</p>
                      <p className="mt-1 text-xs leading-relaxed text-agri-muted">{faq.answerEn}</p>
                    </div>
                    <div className="rounded-xl border border-agri-border bg-agri-canvas p-3">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-agri-primary">
                        Tagalog
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-agri-text">{faq.questionTl}</p>
                      <p className="mt-1 text-xs leading-relaxed text-agri-muted">{faq.answerTl}</p>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-[11px] text-agri-muted">Updated {faq.updatedAt}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {advisories.map((adv) => (
              <div
                key={adv.id}
                className="rounded-card border border-agri-border bg-agri-surface p-5 shadow-card"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                        adv.severity === 'urgent'
                          ? 'bg-agri-red-soft text-agri-red-text'
                          : adv.severity === 'warning'
                          ? 'bg-agri-amber-soft text-agri-amber-text'
                          : 'bg-agri-primary-soft text-agri-primary'
                      }`}
                    >
                      {adv.severity}
                    </span>
                    <span className="rounded-full border border-agri-border bg-agri-canvas px-2.5 py-0.5 text-[11px] font-semibold text-agri-muted">
                      {adv.crop}
                    </span>
                    <span className="text-xs text-agri-muted">{adv.targetArea}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleAdvisoryActive(adv.id)}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                      adv.active
                        ? 'bg-agri-primary text-white'
                        : 'border border-agri-border bg-agri-canvas text-agri-muted'
                    }`}
                  >
                    {adv.active ? 'Live on App' : 'Draft / Hidden'}
                  </button>
                </div>
                <h3 className="mt-2.5 text-base font-bold text-agri-text">{adv.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-agri-muted">{adv.message}</p>
                <p className="mt-3 text-[11px] font-medium text-agri-muted">
                  Published {adv.publishedAt}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile App Preview Card */}
          <div className="rounded-card border border-agri-border bg-agri-surface p-5 shadow-card">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-agri-muted">
              <Smartphone className="h-4 w-4 text-agri-primary" />
              Farmer Mobile Preview
            </div>
            <div className="rounded-2xl border-2 border-agri-border bg-agri-canvas p-4">
              <div className="mb-3 flex items-center justify-between text-[11px] font-bold text-agri-muted">
                <span>AgriSort Farmer App</span>
                <span className="inline-flex items-center gap-1 text-agri-primary">
                  <CheckCircle2 className="h-3 w-3" /> Synced
                </span>
              </div>
              {activeAdvisoryPreview && (
                <div
                  className={`rounded-xl border p-3.5 ${
                    activeAdvisoryPreview.severity === 'warning'
                      ? 'border-agri-amber/40 bg-agri-amber-soft'
                      : activeAdvisoryPreview.severity === 'urgent'
                      ? 'border-agri-red/35 bg-agri-red-soft'
                      : 'border-agri-primary/25 bg-agri-surface'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-agri-primary">
                    {activeAdvisoryPreview.severity !== 'info' && (
                      <AlertTriangle className="h-3.5 w-3.5 text-agri-amber" />
                    )}
                    Market Advisory · {activeAdvisoryPreview.crop}
                  </div>
                  <p className="mt-1 text-sm font-bold text-agri-text">
                    {activeAdvisoryPreview.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-agri-muted">
                    {activeAdvisoryPreview.message}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add FAQ Modal */}
      <Modal
        open={faqModalOpen}
        onClose={() => setFaqModalOpen(false)}
        title="Add Offline Chatbot FAQ"
        subtitle="Provide bilingual English and Tagalog post-harvest guidance."
      >
        <form onSubmit={handleFaqSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Category</label>
              <select
                value={faqForm.category}
                onChange={(e) =>
                  setFaqForm({ ...faqForm, category: e.target.value as OfflineFaqEntry['category'] })
                }
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm font-semibold text-agri-text"
              >
                <option value="Drying">Drying</option>
                <option value="Storage">Storage</option>
                <option value="Pricing">Pricing</option>
                <option value="Grading">Grading</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Crop</label>
              <select
                value={faqForm.crop}
                onChange={(e) => setFaqForm({ ...faqForm, crop: e.target.value as CropType | 'Both' })}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm font-semibold text-agri-text"
              >
                <option value="Palay">Palay</option>
                <option value="Corn">Corn</option>
                <option value="Both">Both</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-agri-muted">Question (English)</label>
            <input
              type="text"
              required
              value={faqForm.questionEn}
              onChange={(e) => setFaqForm({ ...faqForm, questionEn: e.target.value })}
              className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm text-agri-text"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-agri-muted">Answer (English)</label>
            <textarea
              rows={2}
              required
              value={faqForm.answerEn}
              onChange={(e) => setFaqForm({ ...faqForm, answerEn: e.target.value })}
              className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm text-agri-text"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-agri-muted">Tanong (Tagalog)</label>
            <input
              type="text"
              required
              value={faqForm.questionTl}
              onChange={(e) => setFaqForm({ ...faqForm, questionTl: e.target.value })}
              className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm text-agri-text"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-agri-muted">Sagot (Tagalog)</label>
            <textarea
              rows={2}
              required
              value={faqForm.answerTl}
              onChange={(e) => setFaqForm({ ...faqForm, answerTl: e.target.value })}
              className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm text-agri-text"
            />
          </div>

          <div className="flex justify-end gap-2 border-t border-agri-border pt-4">
            <button
              type="button"
              onClick={() => setFaqModalOpen(false)}
              className="rounded-xl border border-agri-border bg-agri-canvas px-4 py-2 text-xs font-bold text-agri-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-agri-primary px-5 py-2 text-xs font-bold text-white hover:bg-agri-primary-hover"
            >
              Save to Offline Pack
            </button>
          </div>
        </form>
      </Modal>

      {/* Broadcast Advisory Modal */}
      <Modal
        open={advModalOpen}
        onClose={() => setAdvModalOpen(false)}
        title="Broadcast Market Advisory"
        subtitle="Publish a notice to farmers' mobile Home & Analytics dashboards."
      >
        <form onSubmit={handleAdvSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold text-agri-muted">Headline</label>
            <input
              type="text"
              required
              value={advForm.title}
              onChange={(e) => setAdvForm({ ...advForm, title: e.target.value })}
              placeholder="e.g., Dry Palay rates up across Mangaldan mills"
              className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm text-agri-text"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Crop Focus</label>
              <select
                value={advForm.crop}
                onChange={(e) => setAdvForm({ ...advForm, crop: e.target.value as CropType | 'Both' })}
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm font-semibold text-agri-text"
              >
                <option value="Palay">Palay</option>
                <option value="Corn">Corn</option>
                <option value="Both">Both</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-agri-muted">Severity</label>
              <select
                value={advForm.severity}
                onChange={(e) =>
                  setAdvForm({ ...advForm, severity: e.target.value as MarketAdvisory['severity'] })
                }
                className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm font-semibold text-agri-text"
              >
                <option value="info">Info (Market Opportunity)</option>
                <option value="warning">Warning (Weather / Drying)</option>
                <option value="urgent">Urgent (Spoilage Alert)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-agri-muted">Target Area</label>
            <input
              type="text"
              required
              value={advForm.targetArea}
              onChange={(e) => setAdvForm({ ...advForm, targetArea: e.target.value })}
              className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm text-agri-text"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-agri-muted">Advisory Message</label>
            <textarea
              rows={3}
              required
              value={advForm.message}
              onChange={(e) => setAdvForm({ ...advForm, message: e.target.value })}
              className="w-full rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-sm text-agri-text"
            />
          </div>

          <div className="flex justify-end gap-2 border-t border-agri-border pt-4">
            <button
              type="button"
              onClick={() => setAdvModalOpen(false)}
              className="rounded-xl border border-agri-border bg-agri-canvas px-4 py-2 text-xs font-bold text-agri-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-agri-primary px-5 py-2 text-xs font-bold text-white hover:bg-agri-primary-hover"
            >
              Publish Advisory
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
