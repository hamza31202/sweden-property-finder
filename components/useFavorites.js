"use client";

import { useCallback, useEffect, useState } from "react";

export const FAVORITES_KEY = "sweden-property-finder:favorites";
const FAVORITES_EVENT = "sweden-property-finder:favorites-changed";

function readFavorites() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(FAVORITES_KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

/**
 * Shared favorites state backed by localStorage.
 *
 * Every component using this hook (header count, cards, explorer, favorites
 * page) stays in sync through a custom window event, and across tabs through
 * the native `storage` event.
 */
export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFavoriteIds(readFavorites());
    setLoaded(true);

    function sync() {
      setFavoriteIds(readFavorites());
    }
    window.addEventListener(FAVORITES_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(FAVORITES_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggleFavorite = useCallback((id) => {
    const current = readFavorites();
    const next = current.includes(id)
      ? current.filter((favoriteId) => favoriteId !== id)
      : [...current, id];
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    } catch {
      // Storage unavailable (private mode): state still updates for the session.
    }
    setFavoriteIds(next);
    window.dispatchEvent(new Event(FAVORITES_EVENT));
  }, []);

  const clearFavorites = useCallback(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, "[]");
    } catch {
      // See above.
    }
    setFavoriteIds([]);
    window.dispatchEvent(new Event(FAVORITES_EVENT));
  }, []);

  return { favoriteIds, toggleFavorite, clearFavorites, loaded };
}
