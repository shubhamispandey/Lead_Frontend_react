import { apiFetch } from "~/services/api";

export type Lead = {
  id: number;
  name: string;
  email: string;
  phone: string;
  source: string;
  status: boolean;
  created_at?: string;
  created_by?: number;
};

export type LeadPayload = {
  name: string;
  email: string;
  phone: string;
  source: string;
  status: boolean;
};

export function listLeads(): Promise<Lead[]> {
  return apiFetch<Lead[]>("/api/leads/");
}

export function getLead(id: number): Promise<Lead> {
  return apiFetch<Lead>(`/api/leads/${id}/`);
}

export function createLead(payload: LeadPayload): Promise<Lead> {
  return apiFetch<Lead>("/api/leads/", {
    method: "POST",
    json: payload,
  });
}

export function updateLead(id: number, payload: Partial<LeadPayload>): Promise<Lead> {
  return apiFetch<Lead>(`/api/leads/${id}/`, {
    method: "PATCH",
    json: payload,
  });
}

export function deleteLead(id: number): Promise<void> {
  return apiFetch<void>(`/api/leads/${id}/`, {
    method: "DELETE",
  });
}
