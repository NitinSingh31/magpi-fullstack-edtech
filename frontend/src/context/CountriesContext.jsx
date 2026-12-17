import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import api from '../services/api.js';

export const DEFAULT_COUNTRIES_LIST = [
  { _id: 'default_au', name: 'Australia', code: 'AU', flag: '/assets/psittacus/flag-australia.png', order: 1, isActive: true },
  { _id: 'default_ae', name: 'UAE', code: 'AE', flag: '/assets/psittacus/flag-uae.png', order: 2, isActive: true },
  { _id: 'default_ca', name: 'Canada', code: 'CA', flag: '/assets/psittacus/flag-canada.png', order: 3, isActive: true },
  { _id: 'default_sg', name: 'Singapore', code: 'SG', flag: '/assets/psittacus/flag-singapore.png', order: 4, isActive: true },
  { _id: 'default_kw', name: 'Kuwait', code: 'KW', flag: '/assets/psittacus/flag-kuwait.png', order: 5, isActive: true },
  { _id: 'default_nl', name: 'Netherlands', code: 'NL', flag: '/assets/psittacus/flag-netherlands.png', order: 6, isActive: true },
  { _id: 'default_in', name: 'India', code: 'IN', flag: '/assets/psittacus/flag-india.png', order: 7, isActive: true },
  { _id: 'default_us', name: 'USA', code: 'US', flag: '/assets/psittacus/flag-usa.png', order: 8, isActive: true },
  { _id: 'default_gb', name: 'United Kingdom', code: 'GB', flag: '/assets/psittacus/flag-uk.png', order: 9, isActive: true },
  { _id: 'default_nz', name: 'New Zealand', code: 'NZ', flag: '/assets/psittacus/flag-nz.png', order: 10, isActive: true },
  { _id: 'default_sa', name: 'Saudi Arabia', code: 'SA', flag: '/assets/psittacus/flag-saudi.png', order: 11, isActive: true },
  { _id: 'default_za', name: 'South Africa', code: 'ZA', flag: '/assets/psittacus/flag-southafrica.png', order: 12, isActive: true }
];

const COUNTRY_ISO_MAP = {
  australia: 'au',
  uae: 'ae',
  'united arab emirates': 'ae',
  dubai: 'ae',
  canada: 'ca',
  singapore: 'sg',
  kuwait: 'kw',
  netherlands: 'nl',
  holland: 'nl',
  india: 'in',
  usa: 'us',
  'united states': 'us',
  'united states of america': 'us',
  uk: 'gb',
  'united kingdom': 'gb',
  britain: 'gb',
  england: 'gb',
  'new zealand': 'nz',
  'saudi arabia': 'sa',
  ksa: 'sa',
  'south africa': 'za',
  qatar: 'qa',
  bahrain: 'bh',
  oman: 'om',
  jordan: 'jo',
  egypt: 'eg',
  lebanon: 'lb',
  germany: 'de',
  france: 'fr',
  spain: 'es',
  italy: 'it',
  switzerland: 'ch',
  sweden: 'se',
  norway: 'no',
  denmark: 'dk',
  finland: 'fi',
  ireland: 'ie',
  belgium: 'be',
  austria: 'at',
  portugal: 'pt',
  poland: 'pl',
  turkey: 'tr',
  turkiye: 'tr',
  greece: 'gr',
  russia: 'ru',
  japan: 'jp',
  china: 'cn',
  'hong kong': 'hk',
  taiwan: 'tw',
  'south korea': 'kr',
  korea: 'kr',
  malaysia: 'my',
  indonesia: 'id',
  thailand: 'th',
  vietnam: 'vn',
  philippines: 'ph',
  pakistan: 'pk',
  bangladesh: 'bd',
  'sri lanka': 'lk',
  nepal: 'np',
  nigeria: 'ng',
  kenya: 'ke',
  ghana: 'gh',
  morocco: 'ma',
  brazil: 'br',
  mexico: 'mx',
  argentina: 'ar',
  chile: 'cl',
  colombia: 'co'
};

export function lookupCountryIso(name = '') {
  const key = String(name || '').trim().toLowerCase();
  return COUNTRY_ISO_MAP[key] || '';
}

export function resolveCountryFlagUrl({ name = '', code = '', flag = '' } = {}) {
  const cleanFlag = String(flag || '').trim();
  if (cleanFlag) return cleanFlag;

  const cleanCode = String(code || '').trim().toLowerCase();
  const iso = cleanCode.length === 2 ? cleanCode : lookupCountryIso(name);
  if (iso) {
    return `https://flagcdn.com/w80/${iso}.png`;
  }
  return '';
}

const CACHE_KEY = 'magpi_site_countries_cache';

const CountriesContext = createContext({
  countries: DEFAULT_COUNTRIES_LIST,
  activeCountries: DEFAULT_COUNTRIES_LIST,
  loading: false,
  refreshCountries: async () => {},
  createCountry: async () => {},
  updateCountry: async () => {},
  deleteCountry: async () => {},
  resetCountries: async () => {}
});

export function CountriesProvider({ children }) {
  const [countries, setCountries] = useState(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (_) {}
    return DEFAULT_COUNTRIES_LIST;
  });

  const [loading, setLoading] = useState(false);

  const persistCountries = useCallback((nextList) => {
    setCountries(nextList);
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(nextList));
    } catch (_) {}
  }, []);

  const refreshCountries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getCountries();
      if (res && res.success && Array.isArray(res.data) && res.data.length > 0) {
        persistCountries(res.data);
      }
    } catch (err) {
      console.warn('[CountriesContext] Could not load dynamic countries, using fallbacks:', err.message);
    } finally {
      setLoading(false);
    }
  }, [persistCountries]);

  useEffect(() => {
    refreshCountries();
  }, [refreshCountries]);

  const activeCountries = useMemo(() => {
    const active = countries.filter(c => c.isActive !== false);
    return active.length > 0 ? active : DEFAULT_COUNTRIES_LIST;
  }, [countries]);

  const createCountry = async (countryData) => {
    const res = await api.createCountry(countryData);
    if (res && res.success && res.data) {
      const next = [...countries, res.data].sort((a, b) => (a.order || 0) - (b.order || 0));
      persistCountries(next);
    }
    return res;
  };

  const updateCountry = async (id, updateData) => {
    const res = await api.updateCountry(id, updateData);
    if (res && res.success && res.data) {
      const next = countries
        .map(c => (c._id === id ? res.data : c))
        .sort((a, b) => (a.order || 0) - (b.order || 0));
      persistCountries(next);
    }
    return res;
  };

  const deleteCountry = async (id) => {
    const res = await api.deleteCountry(id);
    if (res && res.success) {
      const next = countries.filter(c => c._id !== id);
      persistCountries(next);
    }
    return res;
  };

  const resetCountries = async () => {
    const res = await api.resetCountries();
    if (res && res.success && Array.isArray(res.data)) {
      persistCountries(res.data);
    }
    return res;
  };

  return (
    <CountriesContext.Provider
      value={{
        countries,
        activeCountries,
        loading,
        refreshCountries,
        createCountry,
        updateCountry,
        deleteCountry,
        resetCountries
      }}
    >
      {children}
    </CountriesContext.Provider>
  );
}

export function useSiteCountries() {
  return useContext(CountriesContext);
}
