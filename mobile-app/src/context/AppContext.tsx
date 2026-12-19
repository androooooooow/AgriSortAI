import React, { createContext, useContext, useState } from 'react';
import {
  ChatMessage,
  FarmerUser,
  LanguageCode,
  ScanRecord,
} from '../types';
import { CACHED_PRICE_DATE, INITIAL_SCANS } from '../data/mockData';
import { getT, TranslationKey } from '../i18n/translations';

interface AppContextValue {
  hasCompletedOnboarding: boolean;
  completeOnboarding: () => void;
  isAuthenticated: boolean;
  user: FarmerUser;
  login: (contact: string) => void;
  signUp: (profile: FarmerUser) => void;
  updateProfile: (profile: FarmerUser) => void;
  logout: () => void;
  isOffline: boolean;
  setIsOffline: (val: boolean) => void;
  toggleOffline: () => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: TranslationKey) => string;
  scans: ScanRecord[];
  saveScan: (scan: ScanRecord) => void;
  pendingSyncCount: number;
  lastSyncedLabel: string;
  syncNow: () => void;
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string) => void;
  injectHarvestContextToChat: (scan: ScanRecord) => void;
  askOfflineFaq: (question: string, answer: string, tips: string[]) => void;
}

const DEFAULT_USER: FarmerUser = {
  fullName: 'Mang Roberto Dela Cruz',
  barangay: 'Brgy. Salay, Mangaldan, Pangasinan',
  primaryCrop: 'Both',
  contact: '0917-482-3319',
};

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-welcome',
    sender: 'assistant',
    text: 'Magandang araw! I am AgriSort Assistant. Ask me about drying Palay & Corn, preventing storage spoilage, or checking Mangaldan ₱/kg indicative prices.',
    tips: [
      'Dry Palay (Grade A): ₱24.50–₱26.00/kg as of Dec 19, 2026',
      'Yellow Corn (Grade A): ₱18.50–₱20.00/kg as of Dec 19, 2026',
    ],
    timestamp: '08:30 AM',
  },
];

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<FarmerUser>(DEFAULT_USER);
  const [isOffline, setIsOffline] = useState(false);
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [scans, setScans] = useState<ScanRecord[]>(INITIAL_SCANS);
  const [lastSyncedLabel, setLastSyncedLabel] = useState(CACHED_PRICE_DATE);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);

  const t = getT(language);

  const pendingSyncCount = scans.filter((s) => s.syncStatus === 'Pending Sync').length;

  const completeOnboarding = () => setHasCompletedOnboarding(true);

  const login = (contact: string) => {
    if (contact.trim()) {
      setUser((prev) => ({ ...prev, contact: contact.trim() }));
    }
    setIsAuthenticated(true);
  };

  const signUp = (profile: FarmerUser) => {
    setUser(profile);
    setHasCompletedOnboarding(true);
    setIsAuthenticated(true);
  };

  const updateProfile = (profile: FarmerUser) => {
    setUser(profile);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const toggleOffline = () => setIsOffline((prev) => !prev);

  const saveScan = (scan: ScanRecord) => {
    setScans((prev) => {
      const exists = prev.some((item) => item.id === scan.id);
      if (exists) return prev;
      return [scan, ...prev];
    });
  };

  const syncNow = () => {
    if (isOffline) return;
    setScans((prev) => prev.map((s) => ({ ...s, syncStatus: 'Synced' })));
    setLastSyncedLabel('Dec 19, 2026 · Just synced');
  };

  const buildAiReply = (prompt: string): ChatMessage => {
    const q = prompt.toLowerCase();
    const time = 'Just now';

    if (q.includes('patuyuin') || q.includes('dry') || q.includes('tuyo')) {
      return {
        id: `msg-ai-${Date.now()}`,
        sender: 'assistant',
        text:
          language === 'tl'
            ? 'Para makamit ang Grade A na tuyong palay (13–14% moisture), magbilad sa loob ng 2–3 maaraw na araw:'
            : 'To reach Grade A dry palay (13–14% moisture), sun-dry for 2–3 clear days:',
        tips:
          language === 'tl'
            ? [
                'Ilatag ang palay nang 3–4 cm lang ang kapal sa malinis na lona o pavement.',
                'Haluin tuwing 2 oras para pantay ang tuyo at iwasang mabasag ang butil.',
                'Takpan agad kapag lumilim o uulan sa hapon.',
              ]
            : [
                'Spread grains 3–4 cm thick on a clean mat or drying pavement.',
                'Turn every 2 hours for even drying and higher head-rice yield.',
                'Cover immediately before afternoon humidity or rain showers.',
              ],
        priceCard: {
          label: 'Dry Palay (Grade A) — Mangaldan',
          range: '₱24.50 – ₱26.00/kg',
          date: 'Dec 19, 2026',
        },
        timestamp: time,
      };
    }

    if (q.includes('amoy') || q.includes('sako') || q.includes('mold') || q.includes('storage')) {
      return {
        id: `msg-ai-${Date.now()}`,
        sender: 'assistant',
        text:
          language === 'tl'
            ? 'Nagkaka-amoy ang nakasakong mais kapag mataas pa sa 15% ang halumigmig o nakadikit nang direkta sa malamig na semento.'
            : 'Stored corn sacks turn musty when bagged above 15% moisture or placed directly on damp concrete floors.',
        tips:
          language === 'tl'
            ? [
                'Buksan at ibilad agad nang 4–6 oras ang mga sakong mainit sa loob.',
                'Ipatong ang mga sako sa papag na may 10 cm na agwat mula sa sahig.',
                'Ihiwalay ang mga butil na may pangingitim o amag bago ibenta.',
              ]
            : [
                'Open any warm sack and re-dry kernels under direct sun for 4–6 hours.',
                'Elevate sacks on wooden pallets at least 10 cm off concrete floors.',
                'Sort out discolored kernels immediately to protect the rest of the batch.',
              ],
        timestamp: time,
      };
    }

    if (q.includes('corn') || q.includes('mais') || q.includes('sell') || q.includes('price') || q.includes('presyo')) {
      return {
        id: `msg-ai-${Date.now()}`,
        sender: 'assistant',
        text:
          language === 'tl'
            ? 'Maganda ang bilihan ngayong linggo sa Dagupan at Mangaldan (+5.1% sa Yellow Corn at +4.2% sa Dry Palay).'
            : 'Trading rates in Dagupan and Mangaldan are favorable this week (+5.1% for Yellow Corn and +4.2% for Dry Palay).',
        tips:
          language === 'tl'
            ? [
                'Grade A Yellow Corn (<=14% moisture) ang may pinakamataas na presyo sa feed mills.',
                'Ikumpara ang presyo sa Mangaldan Public Trading Post at Dagupan bago mag-deliver.',
              ]
            : [
                'Feed mills pay top rates for Yellow Corn dried to <=14% moisture.',
                'Compare Mangaldan Trading Post and Dagupan Agro-Hub bids before hauling.',
              ],
        priceCard: {
          label: 'Yellow Corn (Grade A) — Dagupan / Mangaldan',
          range: '₱18.50 – ₱20.00/kg',
          date: 'Dec 19, 2026',
        },
        timestamp: time,
      };
    }

    return {
      id: `msg-ai-${Date.now()}`,
      sender: 'assistant',
      text:
        language === 'tl'
          ? 'Narito ang mabilisang gabay para sa iyong ani sa Mangaldan, Pangasinan:'
          : 'Here is quick post-harvest guidance for your Mangaldan, Pangasinan harvest:',
      tips:
        language === 'tl'
          ? [
              'Panatilihing 13–14% moisture ang palay at mais para tumagal ng 45–60 araw.',
              'I-scan ang iyong ani kada 1–2 linggo para maagapan ang pagkasira.',
            ]
          : [
              'Target 13–14% moisture for safe 45–60 day storage of Palay and Corn.',
              'Re-scan stored batches every 1–2 weeks to catch early spoilage cues.',
            ],
      timestamp: time,
    };
  };

  const sendChatMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `msg-u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: 'Just now',
    };
    const reply = buildAiReply(trimmed);
    setChatMessages((prev) => [...prev, userMsg, reply]);
  };

  const injectHarvestContextToChat = (scan: ScanRecord) => {
    const question =
      language === 'tl'
        ? `Anong dapat kong gawin sa aking ${scan.variant} (${scan.grade}, ${scan.condition}) na may ${scan.shelfLifeRangeTl}?`
        : `What should I do with my ${scan.variant} (${scan.grade}, ${scan.condition}) with est. shelf-life ${scan.shelfLifeRangeEn}?`;

    const userMsg: ChatMessage = {
      id: `msg-ctx-u-${Date.now()}`,
      sender: 'user',
      text: question,
      timestamp: 'Just now',
    };

    const reply: ChatMessage = {
      id: `msg-ctx-a-${Date.now() + 1}`,
      sender: 'assistant',
      text:
        language === 'tl'
          ? `Base sa iyong scan (${scan.id}): ${scan.verdictTl}.`
          : `Based on your scan (${scan.id}): ${scan.verdictEn}.`,
      tips: language === 'tl' ? scan.riskFactorsTl : scan.riskFactorsEn,
      priceCard: {
        label: `${scan.variant} (${scan.grade})`,
        range: `₱${scan.minPricePerKg.toFixed(2)} – ₱${scan.maxPricePerKg.toFixed(2)}/kg`,
        date: scan.priceEffectiveDate,
      },
      timestamp: 'Just now',
    };

    setChatMessages((prev) => [...prev, userMsg, reply]);
  };

  const askOfflineFaq = (question: string, answer: string, tips: string[]) => {
    const userMsg: ChatMessage = {
      id: `msg-faq-u-${Date.now()}`,
      sender: 'user',
      text: question,
      timestamp: 'Cached Offline',
    };
    const reply: ChatMessage = {
      id: `msg-faq-a-${Date.now() + 1}`,
      sender: 'assistant',
      text: answer,
      tips,
      timestamp: 'Offline FAQ',
    };
    setChatMessages((prev) => [...prev, userMsg, reply]);
  };

  return (
    <AppContext.Provider
      value={{
        hasCompletedOnboarding,
        completeOnboarding,
        isAuthenticated,
        user,
        login,
        signUp,
        updateProfile,
        logout,
        isOffline,
        setIsOffline,
        toggleOffline,
        language,
        setLanguage,
        t,
        scans,
        saveScan,
        pendingSyncCount,
        lastSyncedLabel,
        syncNow,
        chatMessages,
        sendChatMessage,
        injectHarvestContextToChat,
        askOfflineFaq,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
