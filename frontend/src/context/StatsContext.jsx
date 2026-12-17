import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api.js';

export const DEFAULT_STATS_MAP = {
  students: { value: '12.5K+', label: 'Total Students' },
  teachers: { value: '250+', label: 'Total Teachers' },
  courses: { value: '50+', label: 'Total Courses' }
};

export const DEFAULT_STATS_ITEMS = [
  {
    key: 'students',
    value: '12.5K+',
    label: 'Total Students',
    defaultValue: '12.5K+',
    defaultLabel: 'Total Students',
    description: 'Total students counter displayed on the homepage stats bar and About Us page.',
    isCustom: false
  },
  {
    key: 'teachers',
    value: '250+',
    label: 'Total Teachers',
    defaultValue: '250+',
    defaultLabel: 'Total Teachers',
    description: 'Total teachers/faculty counter displayed on the homepage stats bar.',
    isCustom: false
  },
  {
    key: 'courses',
    value: '50+',
    label: 'Total Courses',
    defaultValue: '50+',
    defaultLabel: 'Total Courses',
    description: 'Total courses/programs counter displayed on the homepage stats bar.',
    isCustom: false
  }
];

const StatsContext = createContext({
  statsMap: DEFAULT_STATS_MAP,
  statsItems: DEFAULT_STATS_ITEMS,
  loading: false,
  getStat: (key) => DEFAULT_STATS_MAP[key] || { value: '', label: '' },
  refreshStats: async () => {},
  updateStats: async () => {},
  resetStats: async () => {}
});

const CACHE_KEY = 'magpi_site_stats_cache';

export function StatsProvider({ children }) {
  const [statsMap, setStatsMap] = useState(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        return { ...DEFAULT_STATS_MAP, ...JSON.parse(cached) };
      }
    } catch (_) {}
    return DEFAULT_STATS_MAP;
  });

  const [statsItems, setStatsItems] = useState(DEFAULT_STATS_ITEMS);
  const [loading, setLoading] = useState(false);

  const applyResponse = useCallback((res) => {
    if (res && res.success) {
      if (res.map) {
        const mergedMap = { ...DEFAULT_STATS_MAP, ...res.map };
        setStatsMap(mergedMap);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(mergedMap));
        } catch (_) {}
      }
      if (Array.isArray(res.items) && res.items.length > 0) {
        setStatsItems(res.items);
      }
    }
  }, []);

  const refreshStats = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getSiteStats();
      applyResponse(res);
    } catch (err) {
      console.warn('[StatsContext] Could not load dynamic stats, using fallbacks:', err.message);
    } finally {
      setLoading(false);
    }
  }, [applyResponse]);

  useEffect(() => {
    refreshStats();
  }, [refreshStats]);

  const getStat = useCallback((key) => {
    if (statsMap && statsMap[key]) {
      return statsMap[key];
    }
    return DEFAULT_STATS_MAP[key] || { value: '', label: '' };
  }, [statsMap]);

  const updateStats = async (statsPayload) => {
    const res = await api.updateSiteStats(statsPayload);
    applyResponse(res);
    return res;
  };

  const resetStats = async (key = null) => {
    const res = await api.resetSiteStats(key);
    applyResponse(res);
    return res;
  };

  return (
    <StatsContext.Provider
      value={{
        statsMap,
        statsItems,
        loading,
        getStat,
        refreshStats,
        updateStats,
        resetStats
      }}
    >
      {children}
    </StatsContext.Provider>
  );
}

export function useSiteStats() {
  return useContext(StatsContext);
}
