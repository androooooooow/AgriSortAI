import React from 'react';
import { Link } from 'react-router-dom';
import {
  ScanLine,
  Users,
  AlertTriangle,
  CalendarClock,
  ArrowUpRight,
  Wheat,
  ArrowRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import { useAdmin } from '../context/AdminContext';
import {
  GRADE_DISTRIBUTION_DATA,
  REGIONAL_PRICE_TREND_DATA,
  SCAN_VOLUME_CHART_DATA,
} from '../data/mockData';
import { GradeBadge, ReadyBadge } from '../components/Badges';

export const OverviewPage: React.FC = () => {
  const { scanLogs, farmers, prices, settings } = useAdmin();

  const totalScans = 342 + (scanLogs.length - 7);
  const palayScans = 204;
  const cornScans = totalScans - palayScans;
  const highRiskBatches = scanLogs.filter((s) => s.shelfLifeDays <= settings.spoilageThresholdDays);
  const latestPriceDate = prices[0]?.effectiveDate ?? '2026-12-19';

  const kpis = [
    {
      label: 'Total Scans (Palay & Corn)',
      value: totalScans.toLocaleString(),
      sub: `${palayScans} Palay · ${cornScans} Corn`,
      delta: '+14.8% this week',
      icon: ScanLine,
      tone: 'primary' as const,
    },
    {
      label: 'Active Farmers',
      value: `${farmers.length * 24}`,
      sub: 'Across 14 Mangaldan barangays',
      delta: '+9 new onboarded',
      icon: Users,
      tone: 'sage' as const,
    },
    {
      label: 'High Spoilage-Risk Batches',
      value: `${highRiskBatches.length}`,
      sub: `Shelf-life <= ${settings.spoilageThresholdDays} days`,
      delta: 'Needs drying / urgent sort',
      icon: AlertTriangle,
      tone: 'red' as const,
    },
    {
      label: 'Last Price Update',
      value: latestPriceDate,
      sub: `${prices.length} active market entries`,
      delta: 'Synced to offline cache',
      icon: CalendarClock,
      tone: 'amber' as const,
    },
  ];

  const iconToneMap = {
    primary: 'bg-agri-primary-soft text-agri-primary',
    sage: 'bg-agri-sage-soft text-agri-primary',
    red: 'bg-agri-red-soft text-agri-red',
    amber: 'bg-agri-amber-soft text-agri-amber-text',
  };

  return (
    <div className="space-y-6">
      {/* 4 KPI Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-card border border-agri-border bg-agri-surface p-5 shadow-card transition hover:border-agri-primary/35"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-wide text-agri-muted">
                  {kpi.label}
                </span>
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${iconToneMap[kpi.tone]}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-extrabold tracking-tight text-agri-text">{kpi.value}</p>
              <p className="mt-1 text-xs font-medium text-agri-muted">{kpi.sub}</p>
              <p
                className={`mt-2.5 inline-flex items-center gap-1 text-xs font-semibold ${
                  kpi.tone === 'red'
                    ? 'text-agri-red-text'
                    : kpi.tone === 'amber'
                    ? 'text-agri-amber-text'
                    : 'text-agri-sage'
                }`}
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
                {kpi.delta}
              </p>
            </div>
          );
        })}
      </section>

      {/* Charts Row 1: Scan Volume + Grade Distribution */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-card border border-agri-border bg-agri-surface p-5 shadow-card lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-agri-text">Scan Volume by Crop</h2>
              <p className="text-xs text-agri-muted">Weekly Palay vs Corn post-harvest scans</p>
            </div>
            <span className="rounded-full bg-agri-primary-soft px-3 py-1 text-xs font-bold text-agri-primary">
              Last 5 Weeks
            </span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SCAN_VOLUME_CHART_DATA} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2DCCB" vertical={false} />
                <XAxis dataKey="week" tick={{ fill: '#5C665A', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#5C665A', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FDFBF7',
                    borderColor: '#E2DCCB',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="palay" name="Palay Scans" fill="#2D5A27" radius={[8, 8, 0, 0]} />
                <Bar dataKey="corn" name="Corn Scans" fill="#D9822B" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-card border border-agri-border bg-agri-surface p-5 shadow-card">
          <div className="mb-4">
            <h2 className="text-base font-bold text-agri-text">Grade Distribution</h2>
            <p className="text-xs text-agri-muted">Share of Grade A, B, and C detections</p>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={GRADE_DISTRIBUTION_DATA}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={84}
                  paddingAngle={4}
                >
                  {GRADE_DISTRIBUTION_DATA.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FDFBF7',
                    borderColor: '#E2DCCB',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-2">
            {GRADE_DISTRIBUTION_DATA.map((item) => {
              const pct = Math.round((item.value / 342) * 100);
              return (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 font-semibold text-agri-text">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    {item.name}
                  </div>
                  <span className="font-bold text-agri-muted">
                    {item.value} scans ({pct}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Row 2: Regional Price Trend + High Spoilage Risk Watch */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-card border border-agri-border bg-agri-surface p-5 shadow-card lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-agri-text">Regional Indicative Price Trend (₱/kg)</h2>
              <p className="text-xs text-agri-muted">
                Mangaldan, Dagupan & Urdaneta average Grade A buying ranges
              </p>
            </div>
            <Link
              to="/prices"
              className="inline-flex items-center gap-1 text-xs font-bold text-agri-primary hover:underline"
            >
              Manage Prices <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={REGIONAL_PRICE_TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2DCCB" vertical={false} />
                <XAxis dataKey="date" tick={{ fill: '#5C665A', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis
                  domain={[16, 27]}
                  tickFormatter={(v) => `₱${v}`}
                  tick={{ fill: '#5C665A', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value: number) => [`₱${value.toFixed(2)}/kg`, '']}
                  contentStyle={{
                    backgroundColor: '#FDFBF7',
                    borderColor: '#E2DCCB',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="dryPalay" name="Dry Palay" stroke="#2D5A27" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="whiteCorn" name="White Corn" stroke="#5A8F49" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="freshPalay" name="Fresh Palay" stroke="#D9822B" strokeWidth={2} strokeDasharray="4 4" />
                <Line type="monotone" dataKey="yellowCorn" name="Yellow Corn" stroke="#C04A3A" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-card border border-agri-border bg-agri-surface p-5 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-agri-text">Spoilage Risk Watch</h2>
              <p className="text-xs text-agri-muted">Urgent batches nearing safe limit</p>
            </div>
            <Link to="/scans" className="text-xs font-bold text-agri-primary hover:underline">
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {highRiskBatches.map((batch) => (
              <div
                key={batch.id}
                className="rounded-xl border border-agri-red/25 bg-agri-red-soft/60 p-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Wheat className="h-4 w-4 text-agri-red" />
                    <p className="text-sm font-bold text-agri-text">{batch.farmerName}</p>
                  </div>
                  <GradeBadge grade={batch.grade} />
                </div>
                <p className="mt-1 text-xs text-agri-muted">
                  {batch.variant} · {batch.condition} · {batch.barangay}
                </p>
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-agri-red-text">
                    Est. {batch.shelfLifeLabel} left
                  </span>
                  <ReadyBadge status={batch.readyStatus} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
