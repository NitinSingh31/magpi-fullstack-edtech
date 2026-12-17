import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import api from '../services/api.js';

export const DEFAULT_BOARDS_LIST = [
  { _id: 'default_ib', name: 'IB', description: 'International Baccalaureate (PYP, MYP & DP)', order: 1, isActive: true },
  { _id: 'default_igcse', name: 'IGCSE', description: 'Cambridge IGCSE & O-Level', order: 2, isActive: true },
  { _id: 'default_sabis', name: 'SABIS', description: 'SABIS Educational System', order: 3, isActive: true },
  { _id: 'default_alevel', name: 'A & AS Level', description: 'Cambridge & Edexcel AS / A-Level', order: 4, isActive: true }
];

const CACHE_KEY = 'magpi_site_boards_cache';

export function formatBoardListSentence(names = []) {
  const clean = names.map(n => String(n || '').trim()).filter(Boolean);
  if (clean.length === 0) return 'IGCSE, IB, A & AS Level, and SABIS';
  if (clean.length === 1) return clean[0];
  if (clean.length === 2) return `${clean[0]} and ${clean[1]}`;
  return `${clean.slice(0, -1).join(', ')}, and ${clean[clean.length - 1]}`;
}

export function formatBoardListAmpersand(names = []) {
  const clean = names.map(n => String(n || '').trim()).filter(Boolean);
  if (clean.length === 0) return 'IB, IGCSE, SABIS & A & AS Level';
  if (clean.length === 1) return clean[0];
  if (clean.length === 2) return `${clean[0]} & ${clean[1]}`;
  return `${clean.slice(0, -1).join(', ')} & ${clean[clean.length - 1]}`;
}

const BoardsContext = createContext({
  boards: DEFAULT_BOARDS_LIST,
  activeBoards: DEFAULT_BOARDS_LIST,
  activeBoardNames: DEFAULT_BOARDS_LIST.map(b => b.name),
  loading: false,
  refreshBoards: async () => {},
  createBoard: async () => {},
  updateBoard: async () => {},
  deleteBoard: async () => {},
  resetBoards: async () => {}
});

export function BoardsProvider({ children }) {
  const [boards, setBoards] = useState(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (_) {}
    return DEFAULT_BOARDS_LIST;
  });

  const [loading, setLoading] = useState(false);

  const persistBoards = useCallback((nextList) => {
    setBoards(nextList);
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(nextList));
    } catch (_) {}
  }, []);

  const refreshBoards = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getBoards();
      if (res && res.success && Array.isArray(res.data) && res.data.length > 0) {
        persistBoards(res.data);
      }
    } catch (err) {
      console.warn('[BoardsContext] Could not load dynamic boards, using fallbacks:', err.message);
    } finally {
      setLoading(false);
    }
  }, [persistBoards]);

  useEffect(() => {
    refreshBoards();
  }, [refreshBoards]);

  const activeBoards = useMemo(() => {
    const active = boards.filter(b => b.isActive !== false);
    return active.length > 0 ? active : DEFAULT_BOARDS_LIST;
  }, [boards]);

  const activeBoardNames = useMemo(
    () => activeBoards.map(b => b.name).filter(Boolean),
    [activeBoards]
  );

  const createBoard = async (boardData) => {
    const res = await api.createBoard(boardData);
    if (res && res.success && res.data) {
      const next = [...boards, res.data].sort((a, b) => (a.order || 0) - (b.order || 0));
      persistBoards(next);
    }
    return res;
  };

  const updateBoard = async (id, updateData) => {
    const res = await api.updateBoard(id, updateData);
    if (res && res.success && res.data) {
      const next = boards
        .map(b => (b._id === id ? res.data : b))
        .sort((a, b) => (a.order || 0) - (b.order || 0));
      persistBoards(next);
    }
    return res;
  };

  const deleteBoard = async (id) => {
    const res = await api.deleteBoard(id);
    if (res && res.success) {
      const next = boards.filter(b => b._id !== id);
      persistBoards(next);
    }
    return res;
  };

  const resetBoards = async () => {
    const res = await api.resetBoards();
    if (res && res.success && Array.isArray(res.data)) {
      persistBoards(res.data);
    }
    return res;
  };

  return (
    <BoardsContext.Provider
      value={{
        boards,
        activeBoards,
        activeBoardNames,
        loading,
        refreshBoards,
        createBoard,
        updateBoard,
        deleteBoard,
        resetBoards
      }}
    >
      {children}
    </BoardsContext.Provider>
  );
}

export function useSiteBoards() {
  return useContext(BoardsContext);
}
