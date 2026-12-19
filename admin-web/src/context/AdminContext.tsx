import React, { createContext, useContext, useState } from 'react';
import {
  INITIAL_ADVISORIES,
  INITIAL_FAQS,
  INITIAL_FARMERS,
  INITIAL_PRICES,
  INITIAL_RULES,
  INITIAL_SCAN_LOGS,
} from '../data/mockData';
import {
  FarmerProfile,
  FarmerScanLog,
  GradingRule,
  MarketAdvisory,
  MarketPriceEntry,
  OfflineFaqEntry,
} from '../types';

export interface AdminSettingsState {
  adminName: string;
  adminEmail: string;
  roleTitle: string;
  municipality: string;
  spoilageThresholdDays: number;
  offlineCacheExpiryHours: number;
  autoFlagGradeC: boolean;
  pushPriceDigest: boolean;
}

interface AdminContextValue {
  isAuthenticated: boolean;
  login: (email: string) => void;
  logout: () => void;
  prices: MarketPriceEntry[];
  addPrice: (entry: Omit<MarketPriceEntry, 'id'>) => void;
  updatePrice: (entry: MarketPriceEntry) => void;
  deletePrice: (id: string) => void;
  rules: GradingRule[];
  updateRule: (rule: GradingRule) => void;
  farmers: FarmerProfile[];
  scanLogs: FarmerScanLog[];
  faqs: OfflineFaqEntry[];
  addFaq: (faq: Omit<OfflineFaqEntry, 'id' | 'updatedAt'>) => void;
  toggleFaqActive: (id: string) => void;
  deleteFaq: (id: string) => void;
  advisories: MarketAdvisory[];
  addAdvisory: (adv: Omit<MarketAdvisory, 'id' | 'publishedAt'>) => void;
  toggleAdvisoryActive: (id: string) => void;
  settings: AdminSettingsState;
  updateSettings: (next: Partial<AdminSettingsState>) => void;
  resetDemoData: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const DEFAULT_SETTINGS: AdminSettingsState = {
  adminName: 'Engr. Clarissa Morales',
  adminEmail: 'admin@agrisort.ph',
  roleTitle: 'Municipal Agriculture Coordinator',
  municipality: 'Mangaldan, Pangasinan',
  spoilageThresholdDays: 4,
  offlineCacheExpiryHours: 72,
  autoFlagGradeC: true,
  pushPriceDigest: true,
};

const AdminContext = createContext<AdminContextValue | null>(null);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [prices, setPrices] = useState<MarketPriceEntry[]>(INITIAL_PRICES);
  const [rules, setRules] = useState<GradingRule[]>(INITIAL_RULES);
  const [farmers, setFarmers] = useState<FarmerProfile[]>(INITIAL_FARMERS);
  const [scanLogs, setScanLogs] = useState<FarmerScanLog[]>(INITIAL_SCAN_LOGS);
  const [faqs, setFaqs] = useState<OfflineFaqEntry[]>(INITIAL_FAQS);
  const [advisories, setAdvisories] = useState<MarketAdvisory[]>(INITIAL_ADVISORIES);
  const [settings, setSettings] = useState<AdminSettingsState>(DEFAULT_SETTINGS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const login = (email: string) => {
    setSettings((prev) => ({ ...prev, adminEmail: email || prev.adminEmail }));
    setIsAuthenticated(true);
    showToast('Signed in to AgriSort AI Admin Console');
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const addPrice = (entry: Omit<MarketPriceEntry, 'id'>) => {
    const newEntry: MarketPriceEntry = {
      ...entry,
      id: `prc-${Date.now()}`,
    };
    setPrices((prev) => [newEntry, ...prev]);
    showToast(`Added ${entry.variant} (${entry.grade}) price entry`);
  };

  const updatePrice = (entry: MarketPriceEntry) => {
    setPrices((prev) => prev.map((p) => (p.id === entry.id ? entry : p)));
    showToast(`Updated ${entry.variant} (${entry.grade}) market rate`);
  };

  const deletePrice = (id: string) => {
    setPrices((prev) => prev.filter((p) => p.id !== id));
    showToast('Removed price entry');
  };

  const updateRule = (rule: GradingRule) => {
    setRules((prev) => prev.map((r) => (r.id === rule.id ? rule : r)));
    showToast(`Updated ${rule.crop} — ${rule.condition} grading baseline`);
  };

  const addFaq = (faq: Omit<OfflineFaqEntry, 'id' | 'updatedAt'>) => {
    const entry: OfflineFaqEntry = {
      ...faq,
      id: `faq-${Date.now()}`,
      updatedAt: '2026-12-19',
    };
    setFaqs((prev) => [entry, ...prev]);
    showToast('Added offline FAQ to mobile cache pack');
  };

  const toggleFaqActive = (id: string) => {
    setFaqs((prev) => prev.map((f) => (f.id === id ? { ...f, active: !f.active } : f)));
  };

  const deleteFaq = (id: string) => {
    setFaqs((prev) => prev.filter((f) => f.id !== id));
    showToast('Removed FAQ entry');
  };

  const addAdvisory = (adv: Omit<MarketAdvisory, 'id' | 'publishedAt'>) => {
    const entry: MarketAdvisory = {
      ...adv,
      id: `adv-${Date.now()}`,
      publishedAt: '2026-12-19 19:45',
    };
    setAdvisories((prev) => [entry, ...prev]);
    showToast('Published advisory to farmer mobile feed');
  };

  const toggleAdvisoryActive = (id: string) => {
    setAdvisories((prev) => prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a)));
  };

  const updateSettings = (next: Partial<AdminSettingsState>) => {
    setSettings((prev) => ({ ...prev, ...next }));
    showToast('Saved admin configuration');
  };

  const resetDemoData = () => {
    setPrices(INITIAL_PRICES);
    setRules(INITIAL_RULES);
    setFarmers(INITIAL_FARMERS);
    setScanLogs(INITIAL_SCAN_LOGS);
    setFaqs(INITIAL_FAQS);
    setAdvisories(INITIAL_ADVISORIES);
    setSettings(DEFAULT_SETTINGS);
    showToast('Prototype demo data reset to defaults');
  };

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
        prices,
        addPrice,
        updatePrice,
        deletePrice,
        rules,
        updateRule,
        farmers,
        scanLogs,
        faqs,
        addFaq,
        toggleFaqActive,
        deleteFaq,
        advisories,
        addAdvisory,
        toggleAdvisoryActive,
        settings,
        updateSettings,
        resetDemoData,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
  return ctx;
};
