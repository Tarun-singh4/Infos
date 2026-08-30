import { siteConfig } from "@/config/site";

export interface AdminSession {
  email: string;
}

export interface ContactMessageRecord {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
  reason?: string;
  read: boolean;
  emailDelivered: boolean;
  createdAt: string;
}

interface MessagesResponse {
  messages: ContactMessageRecord[];
  stats: { total: number; unread: number };
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${siteConfig.apiBaseUrl}${path}`, {
    credentials: "include", // send/receive the httpOnly session cookie
    headers: { "Content-Type": "application/json" },
    ...init,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error ?? "Request failed");
  }
  return data as T;
}

export function adminLogin(email: string, password: string) {
  return request<AdminSession>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function adminLogout() {
  return request<{ success: true }>("/auth/logout", { method: "POST" });
}

export function getCurrentAdmin() {
  return request<AdminSession>("/auth/me");
}

export function listMessages(filter?: "unread") {
  const query = filter ? `?filter=${filter}` : "";
  return request<MessagesResponse>(`/admin/messages${query}`);
}

export function setMessageRead(id: string, read: boolean) {
  return request<{ message: ContactMessageRecord }>(`/admin/messages/${id}/read`, {
    method: "PATCH",
    body: JSON.stringify({ read }),
  });
}

export function deleteMessage(id: string) {
  return request<{ success: true }>(`/admin/messages/${id}`, { method: "DELETE" });
}

export function requestPasswordReset(email: string) {
  return request<{ message: string }>("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export function resetPassword(token: string, newPassword: string) {
  return request<{ success: true }>("/auth/reset-password", {
    method: "POST",
    body: JSON.stringify({ token, newPassword }),
  });
}