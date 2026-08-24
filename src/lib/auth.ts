const ADMIN_STORAGE_KEY = "admin";

export interface AdminUser {
  email: string;
  role: string;
}

function isValidAdminUser(data: unknown): data is AdminUser {
  return (
    typeof data === "object" &&
    data !== null &&
    typeof (data as AdminUser).email === "string" &&
    (data as AdminUser).email.length > 0 &&
    typeof (data as AdminUser).role === "string"
  );
}

export function getAdminFromStorage(): AdminUser | null {
  try {
    const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!isValidAdminUser(parsed)) {
      clearAdminStorage();
      return null;
    }

    return parsed;
  } catch {
    clearAdminStorage();
    return null;
  }
}

export function setAdminStorage(user: AdminUser): void {
  try {
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(user));
  } catch {
    // localStorage unavailable or full — silently fail
  }
}

export function clearAdminStorage(): void {
  try {
    localStorage.removeItem(ADMIN_STORAGE_KEY);
  } catch {
    // localStorage unavailable — silently fail
  }
}
