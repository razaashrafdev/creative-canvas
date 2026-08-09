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

export type Service = {
  id: string;
  icon: string;
  title: string;
  description: string;
  created_at: string;
};

export function useServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchedRef = useRef(false);

  const fetchServices = useCallback(async (force = false) => {
    try {
      if (!force) {
        const cached = getCache<Service[]>('services');
        if (cached) {
          setServices(cached);
          setLoading(false);
          return;
        }
      }

      setLoading(true);
      const res = await fetch(`${API_URL}/api/services`);
      if (!res.ok) throw new Error("Failed to fetch services");
      const data = await res.json();
      setCache('services', data);
      setServices(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  const addService = async (service: { icon: string; title: string; description: string }) => {
    const res = await fetch(`${API_URL}/api/services`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(service),
    });
    if (!res.ok) throw new Error("Failed to add service");
    const data = await res.json();
    setServices((prev) => [...prev, data]);
    cache.delete('services');
    return data;
  };

  const updateService = async (id: string, service: { icon: string; title: string; description: string }) => {
    const res = await fetch(`${API_URL}/api/services/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(service),
    });
    if (!res.ok) throw new Error("Failed to update service");
    const data = await res.json();
    setServices((prev) => prev.map((s) => (s.id === id ? data : s)));
    cache.delete('services');
    return data;
  };

  const deleteService = async (id: string) => {
    const res = await fetch(`${API_URL}/api/services/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete service");
    setServices((prev) => prev.filter((s) => s.id !== id));
    cache.delete('services');
  };

  useEffect(() => {
    if (!fetchedRef.current) {
      fetchedRef.current = true;
      fetchServices();
    }
  }, [fetchServices]);

  return { services, loading, error, addService, updateService, deleteService, refetch: () => fetchServices(true) };
}
