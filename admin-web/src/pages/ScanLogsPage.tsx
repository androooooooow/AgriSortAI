import React, { useMemo, useState } from 'react';
import {
  Search,
  Eye,
  MapPin,
  Phone,
  Clock,
  AlertTriangle,
  CheckCircle2,
  UserCheck,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { CropType, FarmerScanLog, GradeType, SyncStatus } from '../types';
import { GradeBadge, ReadyBadge, SyncBadge } from '../components/Badges';
import { Modal } from '../components/Modal';

export const ScanLogsPage: React.FC = () => {
  const { scanLogs, farmers, settings } = useAdmin();
  const [activeTab, setActiveTab] = useState<'logs' | 'farmers'>('logs');
  const [search, setSearch] = useState('');
  const [cropFilter, setCropFilter] = useState<'All' | CropType>('All');
  const [gradeFilter, setGradeFilter] = useState<'All' | GradeType>('All');
  const [syncFilter, setSyncFilter] = useState<'All' | SyncStatus>('All');
  const [onlyHighRisk, setOnlyHighRisk] = useState(false);
  const [selectedScan, setSelectedScan] = useState<FarmerScanLog | null>(null);

  const filteredLogs = useMemo(() => {
    return scanLogs.filter((log) => {
      if (cropFilter !== 'All' && log.crop !== cropFilter) return false;
      if (gradeFilter !== 'All' && log.grade !== gradeFilter) return false;
      if (syncFilter !== 'All' && log.syncStatus !== syncFilter) return false;
      if (onlyHighRisk && log.shelfLifeDays > settings.spoilageThresholdDays) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          log.farmerName.toLowerCase().includes(q) ||
          log.barangay.toLowerCase().includes(q) ||
          log.id.toLowerCase().includes(q) ||
          log.variant.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [scanLogs, cropFilter, gradeFilter, syncFilter, onlyHighRisk, search, settings.spoilageThresholdDays]);

  const filteredFarmers = useMemo(() => {
    if (!search.trim()) return farmers;
    const q = search.toLowerCase();
    return farmers.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.barangay.toLowerCase().includes(q) ||
        f.phone.toLowerCase().includes(q)
    );
  }, [farmers, search]);

  return (
    <div className="space-y-5">
      {/* Top Tabs & Search */}
      <div className="flex flex-col gap-3 rounded-card border border-agri-border bg-agri-surface p-4 shadow-card lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('logs')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === 'logs'
                ? 'bg-agri-primary text-white'
                : 'border border-agri-border bg-agri-canvas text-agri-muted hover:text-agri-text'
            }`}
          >
            Farmer Scan Logs ({scanLogs.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('farmers')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === 'farmers'
                ? 'bg-agri-primary text-white'
                : 'border border-agri-border bg-agri-canvas text-agri-muted hover:text-agri-text'
            }`}
          >
            Farmer Directory ({farmers.length})
          </button>
        </div>

        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-agri-muted" />
          <input
            type="search"
            placeholder={
              activeTab === 'logs'
                ? 'Search scan ID, farmer, barangay...'
                : 'Search farmer name, barangay, phone...'
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-agri-border bg-agri-canvas py-2 pl-9 pr-3 text-sm text-agri-text outline-none focus:border-agri-primary focus:bg-white"
          />
        </div>
      </div>

      {activeTab === 'logs' ? (
        <>
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter by crop"
              value={cropFilter}
              onChange={(e) => setCropFilter(e.target.value as 'All' | CropType)}
              className="rounded-xl border border-agri-border bg-agri-surface px-3 py-2 text-xs font-bold text-agri-text outline-none focus:border-agri-primary"
            >
              <option value="All">All Crops</option>
              <option value="Palay">Palay</option>
              <option value="Corn">Corn</option>
            </select>

            <select
              aria-label="Filter by grade"
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value as 'All' | GradeType)}
              className="rounded-xl border border-agri-border bg-agri-surface px-3 py-2 text-xs font-bold text-agri-text outline-none focus:border-agri-primary"
            >
              <option value="All">All Grades</option>
              <option value="Grade A">Grade A</option>
              <option value="Grade B">Grade B</option>
              <option value="Grade C">Grade C</option>
            </select>

            <select
              aria-label="Filter by sync status"
              value={syncFilter}
              onChange={(e) => setSyncFilter(e.target.value as 'All' | SyncStatus)}
              className="rounded-xl border border-agri-border bg-agri-surface px-3 py-2 text-xs font-bold text-agri-text outline-none focus:border-agri-primary"
            >
              <option value="All">All Sync States</option>
              <option value="Synced">Synced</option>
              <option value="Pending Sync">Pending Sync</option>
            </select>

            <button
              type="button"
              onClick={() => setOnlyHighRisk((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                onlyHighRisk
                  ? 'border-agri-red bg-agri-red text-white'
                  : 'border-agri-border bg-agri-surface text-agri-red-text hover:bg-agri-red-soft'
              }`}
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              High Spoilage Risk Only
            </button>
          </div>

          {/* Scan Logs Table */}
          <div className="overflow-hidden rounded-card border border-agri-border bg-agri-surface shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-agri-border bg-agri-canvas/80 text-xs font-bold uppercase tracking-wide text-agri-muted">
                    <th className="px-5 py-3.5">Scan ID & Farmer</th>
                    <th className="px-4 py-3.5">Crop & Condition</th>
                    <th className="px-4 py-3.5">Grade</th>
                    <th className="px-4 py-3.5">Ready-to-Sell Status</th>
                    <th className="px-4 py-3.5">Shelf-Life</th>
                    <th className="px-4 py-3.5">Sync Date</th>
                    <th className="px-5 py-3.5 text-right">Inspect</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-agri-border">
                  {filteredLogs.map((log) => {
                    const isUrgent = log.shelfLifeDays <= settings.spoilageThresholdDays;
                    return (
                      <tr key={log.id} className="transition hover:bg-agri-canvas/50">
                        <td className="px-5 py-4">
                          <p className="font-bold text-agri-text">{log.farmerName}</p>
                          <p className="text-xs text-agri-muted">
                            {log.id} · {log.barangay}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-semibold text-agri-text">{log.variant}</p>
                          <p className="text-xs text-agri-muted">{log.condition}</p>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex flex-col items-start gap-1">
                            <GradeBadge grade={log.grade} />
                            <span className="text-[11px] font-medium text-agri-muted">
                              {log.confidence}% conf.
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <ReadyBadge status={log.readyStatus} />
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-bold ${
                              isUrgent ? 'text-agri-red-text' : 'text-agri-text'
                            }`}
                          >
                            <Clock className="h-3.5 w-3.5" />
                            {log.shelfLifeLabel}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex flex-col items-start gap-1">
                            <SyncBadge status={log.syncStatus} />
                            <span className="text-[11px] text-agri-muted">{log.syncedAt}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedScan(log)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-agri-border bg-agri-canvas px-3 py-1.5 text-xs font-bold text-agri-primary transition hover:border-agri-primary hover:bg-agri-primary-soft"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredLogs.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-5 py-10 text-center text-sm text-agri-muted">
                        No scan logs match your active filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* Farmer Directory Grid */
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredFarmers.map((farmer) => (
            <div
              key={farmer.id}
              className="rounded-card border border-agri-border bg-agri-surface p-5 shadow-card"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-agri-primary-soft text-sm font-extrabold text-agri-primary">
                    {farmer.name
                      .split(' ')
                      .slice(0, 2)
                      .map((p) => p[0])
                      .join('')}
                  </div>
                  <div>
                    <h3 className="font-bold text-agri-text">{farmer.name}</h3>
                    <p className="inline-flex items-center gap-1 text-xs text-agri-muted">
                      <MapPin className="h-3 w-3" /> {farmer.barangay}, Mangaldan
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    farmer.status === 'Active'
                      ? 'bg-agri-sage-soft text-agri-primary'
                      : 'bg-agri-amber-soft text-agri-amber-text'
                  }`}
                >
                  {farmer.status}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-agri-border bg-agri-canvas p-3 text-xs">
                <div>
                  <p className="text-agri-muted">Primary Crops</p>
                  <p className="mt-0.5 font-bold text-agri-text">{farmer.primaryCrops.join(' & ')}</p>
                </div>
                <div>
                  <p className="text-agri-muted">Total Scans</p>
                  <p className="mt-0.5 font-bold text-agri-primary">{farmer.totalScans} batches</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-agri-muted">
                <span className="inline-flex items-center gap-1 font-medium">
                  <Phone className="h-3.5 w-3.5" /> {farmer.phone}
                </span>
                <span className="inline-flex items-center gap-1">
                  <UserCheck className="h-3.5 w-3.5 text-agri-sage" /> {farmer.lastActive}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Scan Detail Modal */}
      <Modal
        open={Boolean(selectedScan)}
        onClose={() => setSelectedScan(null)}
        title={selectedScan ? `Scan Batch ${selectedScan.id}` : 'Scan Details'}
        subtitle={
          selectedScan ? `${selectedScan.farmerName} · ${selectedScan.barangay}` : undefined
        }
      >
        {selectedScan && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <GradeBadge grade={selectedScan.grade} />
              <ReadyBadge status={selectedScan.readyStatus} />
              <SyncBadge status={selectedScan.syncStatus} />
              <span className="rounded-full border border-agri-border bg-agri-canvas px-2.5 py-0.5 text-xs font-bold text-agri-muted">
                AI Confidence: {selectedScan.confidence}%
              </span>
            </div>

            <div className="rounded-xl border border-agri-border bg-agri-canvas p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-agri-muted">Verdict</p>
              <p className="mt-1 text-sm font-bold text-agri-text">{selectedScan.verdictText}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-agri-border bg-agri-surface p-3">
                <p className="text-agri-muted">Crop & Condition</p>
                <p className="mt-1 font-bold text-agri-text">
                  {selectedScan.variant} ({selectedScan.condition})
                </p>
              </div>
              <div className="rounded-xl border border-agri-border bg-agri-surface p-3">
                <p className="text-agri-muted">Est. Shelf-Life</p>
                <p className="mt-1 font-bold text-agri-text">{selectedScan.shelfLifeLabel}</p>
              </div>
              <div className="rounded-xl border border-agri-border bg-agri-surface p-3">
                <p className="text-agri-muted">Indicative Market Price</p>
                <p className="mt-1 font-bold text-agri-primary">{selectedScan.priceRange}</p>
              </div>
              <div className="rounded-xl border border-agri-border bg-agri-surface p-3">
                <p className="text-agri-muted">Batch Volume</p>
                <p className="mt-1 font-bold text-agri-text">
                  {selectedScan.estimatedKg} kg (~{Math.round(selectedScan.estimatedKg / 50)} sacks)
                </p>
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-agri-muted">
                Detected Quality & Risk Factors
              </p>
              <ul className="space-y-1.5">
                {selectedScan.riskFactors.map((factor) => (
                  <li key={factor} className="flex items-center gap-2 text-xs font-medium text-agri-text">
                    <CheckCircle2 className="h-3.5 w-3.5 text-agri-sage" />
                    {factor}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end border-t border-agri-border pt-4">
              <button
                type="button"
                onClick={() => setSelectedScan(null)}
                className="rounded-xl bg-agri-primary px-5 py-2.5 text-xs font-bold text-white hover:bg-agri-primary-hover"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
