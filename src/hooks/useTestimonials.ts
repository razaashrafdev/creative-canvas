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

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string | null;
  created_at: string;
};

export function useTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchedRef = useRef(false);

  const fetchTestimonials = useCallback(async (force = false) => {
    try {
      if (!force) {
        const cached = getCache<Testimonial[]>('testimonials');
        if (cached) {
          setTestimonials(cached);
          setLoading(false);
          return;
        }
      }

      setLoading(true);
      const res = await fetch(`${API_URL}/api/testimonials`);
      if (!res.ok) throw new Error("Failed to fetch testimonials");
      const data = await res.json();
      setCache('testimonials', data);
      setTestimonials(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  const addTestimonial = async (testimonial: { quote: string; name: string; role: string; avatar?: string }) => {
    const res = await fetch(`${API_URL}/api/testimonials`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(testimonial),
    });
    if (!res.ok) throw new Error("Failed to add testimonial");
    const data = await res.json();
    setTestimonials((prev) => [...prev, data]);
    cache.delete('testimonials');
    return data;
  };

  const updateTestimonial = async (id: string, testimonial: { quote: string; name: string; role: string; avatar?: string }) => {
    const res = await fetch(`${API_URL}/api/testimonials/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(testimonial),
    });
    if (!res.ok) throw new Error("Failed to update testimonial");
    const data = await res.json();
    setTestimonials((prev) => prev.map((t) => (t.id === id ? data : t)));
    cache.delete('testimonials');
    return data;
  };

  const deleteTestimonial = async (id: string) => {
    const res = await fetch(`${API_URL}/api/testimonials/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete testimonial");
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
    cache.delete('testimonials');
  };

  useEffect(() => {
    if (!fetchedRef.current) {
      fetchedRef.current = true;
      fetchTestimonials();
    }
  }, [fetchTestimonials]);

  return { testimonials, loading, error, addTestimonial, updateTestimonial, deleteTestimonial, refetch: () => fetchTestimonials(true) };
}
