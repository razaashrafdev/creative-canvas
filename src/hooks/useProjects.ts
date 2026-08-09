import { useState, useEffect, useCallback, useRef } from "react";

const API_URL = import.meta.env.VITE_BACKEND_URL;

const cache = new Map<string, { data: unknown; expiry: number }>();
const CACHE_TTL = 30 * 1000;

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

export type Project = {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  cover: string;
  summary: string;
  brief: string;
  role: string;
  deliverables: string[];
  description?: string;
  technologies?: string[];
  features?: string[];
  live_url?: string;
  github_url?: string;
  created_at?: string;
};

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchedRef = useRef(false);

  const fetchProjects = useCallback(async (force = false) => {
    try {
      if (!force) {
        const cached = getCache<Project[]>('projects');
        if (cached) {
          setProjects(cached);
          setLoading(false);
          return;
        }
      }

      setLoading(true);
      const res = await fetch(`${API_URL}/api/projects`);
      if (!res.ok) throw new Error("Failed to fetch projects");
      const data = await res.json();
      setCache('projects', data);
      setProjects(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  const addProject = async (project: Omit<Project, "id" | "created_at">) => {
    const res = await fetch(`${API_URL}/api/projects`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(project),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: "Failed to create project" }));
      throw new Error(err.error || "Failed to create project");
    }
    const data = await res.json();
    setProjects((prev) => [data, ...prev]);
    cache.delete('projects');
    cache.delete('project_categories');
    return data;
  };

  const updateProject = async (id: string, project: Partial<Project>) => {
    const res = await fetch(`${API_URL}/api/projects/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(project),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: "Failed to update project" }));
      throw new Error(err.error || "Failed to update project");
    }
    const data = await res.json();
    setProjects((prev) => prev.map((p) => (p.id === id ? data : p)));
    cache.delete('projects');
    cache.delete('project_categories');
    return data;
  };

  const deleteProject = async (id: string) => {
    const res = await fetch(`${API_URL}/api/projects/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: "Failed to delete project" }));
      throw new Error(err.error || "Failed to delete project");
    }
    setProjects((prev) => prev.filter((p) => p.id !== id));
    cache.delete('projects');
    cache.delete('project_categories');
  };

  useEffect(() => {
    if (!fetchedRef.current) {
      fetchedRef.current = true;
      fetchProjects();
    }
  }, [fetchProjects]);

  return {
    projects,
    loading,
    error,
    addProject,
    updateProject,
    deleteProject,
    refetch: () => fetchProjects(true),
  };
}
