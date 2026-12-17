import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api.js';

export const DEFAULT_PRICING_CONFIG = {
  currencySymbol: '$',
  curriculums: [
    { key: 'Cambridge IGCSE', name: 'Cambridge IGCSE / GCSE', tag: 'Grades 9-10', baseRate: 36 },
    { key: 'IB MYP / DP', name: 'IB Diploma (DP) & MYP', tag: 'Standard & Higher Level', baseRate: 46 },
    { key: 'AS & A-Levels', name: 'Cambridge & Edexcel A-Levels', tag: 'Grades 11-12', baseRate: 44 },
    { key: 'US Common Core / AP', name: 'US Curriculum & AP Prep', tag: 'College Board Aligned', baseRate: 42 },
    { key: 'STEAM & AI Coding', name: 'STEAM, Python & AI Labs', tag: 'Ages 8-18', baseRate: 38 },
    { key: 'Global Languages', name: 'French, Spanish & German', tag: 'DELF / DELE Prep', baseRate: 34 }
  ],
  tiers: [
    { key: 'mentor', name: 'Senior Mentor', multiplier: 1.0, desc: 'Accredited specialist with 3+ years proven student track record.' },
    { key: 'examiner', name: 'Master Examiner Tier', multiplier: 1.25, desc: 'Official Cambridge/IB Board examiner or Ivy/Oxbridge alumnus.' }
  ],
  commitments: [
    { hours: 2, label: '2 hrs / week', totalMonth: 8, discountPercent: 0, tag: 'Steady Pace', popular: false },
    { hours: 4, label: '4 hrs / week', totalMonth: 16, discountPercent: 10, tag: 'Most Popular', popular: true },
    { hours: 6, label: '6 hrs / week', totalMonth: 24, discountPercent: 18, tag: 'Exam Fast-Track', popular: false },
    { hours: 8, label: '8 hrs / week', totalMonth: 32, discountPercent: 22, tag: 'Comprehensive Double-Subject', popular: false }
  ],
  updatedAt: null
};

const CACHE_KEY = 'magpi_site_pricing_cache';

const PricingContext = createContext({
  pricing: DEFAULT_PRICING_CONFIG,
  loading: false,
  refreshPricing: async () => {},
  updatePricing: async () => {},
  resetPricing: async () => {}
});

export function PricingProvider({ children }) {
  const [pricing, setPricing] = useState(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && Array.isArray(parsed.curriculums) && parsed.curriculums.length > 0) {
          return { ...DEFAULT_PRICING_CONFIG, ...parsed };
        }
      }
    } catch (_) {}
    return DEFAULT_PRICING_CONFIG;
  });

  const [loading, setLoading] = useState(false);

  const applyResponse = useCallback((res) => {
    if (res && res.success && res.data) {
      const next = { ...DEFAULT_PRICING_CONFIG, ...res.data };
      setPricing(next);
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(next));
      } catch (_) {}
    }
  }, []);

  const refreshPricing = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getPricingConfig();
      applyResponse(res);
    } catch (err) {
      console.warn('[PricingContext] Could not load dynamic pricing, using defaults:', err.message);
    } finally {
      setLoading(false);
    }
  }, [applyResponse]);

  useEffect(() => {
    refreshPricing();
  }, [refreshPricing]);

  const updatePricing = async (pricingData) => {
    const res = await api.updatePricingConfig(pricingData);
    applyResponse(res);
    return res;
  };

  const resetPricing = async () => {
    const res = await api.resetPricingConfig();
    applyResponse(res);
    return res;
  };

  return (
    <PricingContext.Provider
      value={{
        pricing,
        loading,
        refreshPricing,
        updatePricing,
        resetPricing
      }}
    >
      {children}
    </PricingContext.Provider>
  );
}

export function useSitePricing() {
  return useContext(PricingContext);
}
