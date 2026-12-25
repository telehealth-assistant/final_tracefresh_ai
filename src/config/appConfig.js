const currentOrigin = typeof window === "undefined" ? "" : window.location.origin;

export const FRONTEND_BASE_URL = import.meta.env.VITE_PUBLIC_BASE_URL || currentOrigin || "http://localhost:5173";
export const BACKEND_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";
export const API_BASE_URL = BACKEND_BASE_URL;