import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Tag,
  SlidersHorizontal,
  Users,
  MessageSquareText,
  Settings,
  LogOut,
  Sprout,
  Menu,
  X,
  Bell,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

const NAV_ITEMS = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/prices', label: 'Fair-Market Prices', icon: Tag },
  { to: '/rules', label: 'Grading & Shelf-Life', icon: SlidersHorizontal },
  { to: '/scans', label: 'Farmer Scans & Users', icon: Users },
  { to: '/knowledge', label: 'Chatbot & Advisories', icon: MessageSquareText },
  { to: '/settings', label: 'Admin Settings', icon: Settings },
];

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  '/': {
    title: 'Overview Dashboard',
    subtitle: 'Post-harvest grading metrics, spoilage watch, and regional Palay & Corn pricing.',
  },
  '/prices': {
    title: 'Fair-Market Price Manager',
    subtitle: 'Manage dated indicative ₱/kg rates across Mangaldan and nearby Pangasinan markets.',
  },
  '/rules': {
    title: 'Grading & Shelf-Life Rules',
    subtitle: 'Tune moisture baselines, safe storage windows, and Ready-to-Sell criteria.',
  },
  '/scans': {
    title: 'Farmer Scan Logs & Users',
    subtitle: 'Review synced field scans, high-risk spoilage batches, and registered smallholder farmers.',
  },
  '/knowledge': {
    title: 'Chatbot Knowledge & Advisories',
    subtitle: 'Curate offline post-harvest FAQs and broadcast timely market advisories.',
  },
  '/settings': {
    title: 'Admin Settings',
    subtitle: 'Manage coordinator account, alert thresholds, and offline sync parameters.',
  },
};

export const AdminLayout: React.FC = () => {
  const { settings, logout, toastMessage, scanLogs } = useAdmin();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const location = useLocation();

  const headerInfo = PAGE_TITLES[location.pathname] ?? PAGE_TITLES['/'];
  const highRiskCount = scanLogs.filter((s) => s.shelfLifeDays <= settings.spoilageThresholdDays).length;

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Main navigation">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                isActive
                  ? 'bg-agri-primary text-white shadow-sm'
                  : 'text-agri-muted hover:bg-agri-canvas hover:text-agri-text'
              }`
            }
          >
            <Icon className="h-[18px] w-[18px] shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-agri-canvas text-agri-text">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-agri-border bg-agri-surface lg:flex">
        <div className="flex items-center gap-3 border-b border-agri-border px-5 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-agri-primary text-white shadow-sm">
            <Sprout className="h-5 w-5" />
          </div>
          <div>
            <p className="text-base font-extrabold tracking-tight text-agri-primary">AgriSort AI</p>
            <p className="text-xs font-medium text-agri-muted">Admin Console</p>
          </div>
        </div>

        {renderNavLinks()}

        <div className="border-t border-agri-border p-4">
          <div className="mb-3 rounded-xl border border-agri-border bg-agri-canvas p-3">
            <p className="text-xs font-bold text-agri-text">{settings.adminName}</p>
            <p className="text-[11px] text-agri-muted">{settings.roleTitle}</p>
            <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-agri-primary">
              <MapPin className="h-3 w-3" /> {settings.municipality}
            </p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-agri-border bg-agri-surface px-3 py-2 text-xs font-semibold text-agri-muted transition hover:border-agri-red/40 hover:bg-agri-red-soft hover:text-agri-red-text"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-agri-text/45 backdrop-blur-[1px]"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[82vw] flex-col border-r border-agri-border bg-agri-surface shadow-modal">
            <div className="flex items-center justify-between border-b border-agri-border px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-agri-primary text-white">
                  <Sprout className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-agri-primary">AgriSort AI</p>
                  <p className="text-[11px] text-agri-muted">Admin Console</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close menu"
                className="rounded-lg border border-agri-border p-1.5 text-agri-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderNavLinks(() => setMobileNavOpen(false))}
            <div className="border-t border-agri-border p-4">
              <button
                type="button"
                onClick={logout}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-agri-border py-2 text-xs font-semibold text-agri-red-text hover:bg-agri-red-soft"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-agri-border bg-agri-surface/95 backdrop-blur">
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open navigation menu"
                className="rounded-xl border border-agri-border bg-agri-canvas p-2 text-agri-text lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-lg font-extrabold tracking-tight text-agri-text sm:text-xl">
                  {headerInfo.title}
                </h1>
                <p className="hidden text-xs text-agri-muted sm:block">{headerInfo.subtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-full border border-agri-border bg-agri-canvas px-3 py-1.5 text-xs font-semibold text-agri-muted md:inline-flex">
                <span className="h-2 w-2 rounded-full bg-agri-sage" />
                Pangasinan Market Feed: Dec 19, 2026
              </div>
              <div
                className="relative flex items-center gap-1.5 rounded-xl border border-agri-border bg-agri-canvas px-3 py-2 text-xs font-bold text-agri-text"
                title="High spoilage-risk batches flagged"
              >
                <Bell className="h-4 w-4 text-agri-amber" />
                <span>{highRiskCount} Alerts</span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Live Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-card border border-agri-primary/25 bg-agri-primary px-4 py-3 text-sm font-semibold text-white shadow-modal"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B8E6AF]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
