import { useState, useEffect, useCallback, useRef } from "react";

const API_URL = import.meta.env.VITE_BACKEND_URL;

// Client-side cache
const cache = new Map<string, { data: unknown; expiry: number }>();
const CACHE_TTL = 30 * 1000; // 30 seconds

function getCache<T>(key: string): T | null {
  const item = cache.get(key);
  if (!item) return null;
  if (Date.now() > item.expiry) {
    cache.delete(key);
    return null;
  }
  return item.data as T;
}

function setCache<T>(key: string, data: T) {
  cache.set(key, { data, expiry: Date.now() + CACHE_TTL });
}

export type Social = {
  label: string;
  href: string;
};

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export type Designer = {
  name: string;
  role: string;
  tagline: string;
  location: string;
  bio: string;
  longBio: string;
  email: string;
  whatsappNumber: string;
  portrait: string;
  socials: Social[];
  stats: Stat[];
};

const defaultDesigner: Designer = {
  name: "Shumaila Parveen",
  role: "Independent Graphic Designer",
  tagline: "Design that feels inevitable",
  location: "Karachi based — Working worldwide",
  bio: "",
  longBio: "",
  email: "hello@shumaila.studio",
  whatsappNumber: "923001234567",
  portrait: "",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Behance", href: "https://behance.net" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
  stats: [
    { value: 140, suffix: "+", label: "Projects delivered" },
    { value: 62, suffix: "", label: "Clients worldwide" },
    { value: 9, suffix: "yrs", label: "In practice" },
    { value: 14, suffix: "", label: "Design awards" },
  ],
};

export function useSettings() {
  const [designer, setDesigner] = useState<Designer>(defaultDesigner);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchedRef = useRef(false);

  const fetchSettings = useCallback(async (force = false) => {
    try {
      if (!force) {
        const cached = getCache<Designer>('settings_designer');
        if (cached) {
          setDesigner(cached);
          setLoading(false);
          return;
        }
      }

      setLoading(true);
      const res = await fetch(`${API_URL}/api/settings/designer`);
      if (!res.ok) throw new Error("Failed to fetch settings");
      const data = await res.json();
      setCache('settings_designer', data);
      setDesigner(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  const updateSettings = async (data: Designer) => {
    const res = await fetch(`${API_URL}/api/settings/designer`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to update settings");
    const updated = await res.json();
    setDesigner(updated);
    setCache('settings_designer', updated);
    return updated;
  };

  useEffect(() => {
    if (!fetchedRef.current) {
      fetchedRef.current = true;
      fetchSettings();
    }
  }, [fetchSettings]);

  return { designer, loading, error, updateSettings, refetch: () => fetchSettings(true) };
}
