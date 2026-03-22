import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { Button } from "~/components/Button";
import { FlashMessage } from "~/components/FlashMessage";
import { Spinner } from "~/components/Spinner";
import { ApiError } from "~/services/api";
import { deleteLead, listLeads, type Lead } from "~/services/leadsService";
import type { Route } from "./+types/leads-index";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Leads — LeadManager" }];
}

function statusLabel(active: boolean) {
  return active ? "Active" : "Inactive";
}

export default function LeadsIndexPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [flash, setFlash] = useState<{ tone: "success" | "error"; msg: string } | null>(
    null,
  );
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listLeads();
      setLeads(Array.isArray(data) ? data : []);
    } catch (err) {
      const msg =
        err instanceof ApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : "Could not load leads";
      setError(msg);
      setLeads([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    const banner = (location.state as { banner?: string } | null)?.banner;
    if (banner) {
      setFlash({ tone: "success", msg: banner });
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  async function handleDelete(id: number) {
    if (!confirm("Delete this lead? This cannot be undone.")) return;
    setDeletingId(id);
    setFlash(null);
    try {
      await deleteLead(id);
      setLeads((prev) => (prev ? prev.filter((l) => l.id !== id) : prev));
      setFlash({ tone: "success", msg: "Lead deleted." });
    } catch (err) {
      const msg =
        err instanceof ApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : "Delete failed";
      setFlash({ tone: "error", msg });
    } finally {
      setDeletingId(null);
    }
  }

  if (loading) {
    return <Spinner label="Loading leads" />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-surface-900 dark:text-white">
            Leads
          </h1>
          <p className="mt-1 text-sm text-surface-600 dark:text-surface-400">
            Track contacts, sources, and status in one place.
          </p>
        </div>
        <Link
          to="/leads/new"
          className="inline-flex items-center justify-center rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-500 dark:bg-brand-500 dark:hover:bg-brand-400"
        >
          Add lead
        </Link>
      </div>

      {flash ? (
        <FlashMessage
          tone={flash.tone}
          message={flash.msg}
          onDismiss={() => setFlash(null)}
        />
      ) : null}

      {error ? (
        <div className="space-y-3">
          <FlashMessage tone="error" message={error} />
          <Button variant="secondary" onClick={() => void load()}>
            Try again
          </Button>
        </div>
      ) : null}

      {!error && leads && leads.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-surface-300 bg-white/60 px-6 py-16 text-center dark:border-surface-700 dark:bg-surface-900/40">
          <p className="text-surface-600 dark:text-surface-400">
            No leads yet. Create your first lead to get started.
          </p>
          <Link
            to="/leads/new"
            className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400"
          >
            Add a lead →
          </Link>
        </div>
      ) : null}

      {leads && leads.length > 0 ? (
        <div className="overflow-hidden rounded-2xl border border-surface-200/80 bg-white/90 shadow-(--shadow-card) dark:border-surface-700/80 dark:bg-surface-900/60 dark:shadow-(--shadow-card-dark)">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-surface-200 bg-surface-50/90 dark:border-surface-800 dark:bg-surface-900/80">
                  <th className="px-4 py-3 font-semibold text-surface-700 dark:text-surface-300">
                    Name
                  </th>
                  <th className="px-4 py-3 font-semibold text-surface-700 dark:text-surface-300">
                    Email
                  </th>
                  <th className="px-4 py-3 font-semibold text-surface-700 dark:text-surface-300">
                    Phone
                  </th>
                  <th className="px-4 py-3 font-semibold text-surface-700 dark:text-surface-300">
                    Source
                  </th>
                  <th className="px-4 py-3 font-semibold text-surface-700 dark:text-surface-300">
                    Status
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-surface-700 dark:text-surface-300">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
                {leads.map((lead) => (
                  <tr
                    key={lead.id}
                    className="transition-colors hover:bg-brand-50/40 dark:hover:bg-brand-950/20"
                  >
                    <td className="px-4 py-3 font-medium text-surface-900 dark:text-surface-100">
                      {lead.name}
                    </td>
                    <td className="px-4 py-3 text-surface-600 dark:text-surface-400">
                      {lead.email}
                    </td>
                    <td className="px-4 py-3 text-surface-600 dark:text-surface-400">
                      {lead.phone}
                    </td>
                    <td className="px-4 py-3 text-surface-600 dark:text-surface-400">
                      {lead.source}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          lead.status
                            ? "inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
                            : "inline-flex rounded-full bg-surface-200 px-2.5 py-0.5 text-xs font-medium text-surface-700 dark:bg-surface-700 dark:text-surface-200"
                        }
                      >
                        {statusLabel(lead.status)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <Link
                          to={`/leads/${lead.id}/edit`}
                          className="rounded-md px-2 py-1 text-xs font-medium text-brand-700 hover:bg-brand-50 dark:text-brand-300 dark:hover:bg-brand-950/50"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          disabled={deletingId === lead.id}
                          onClick={() => void handleDelete(lead.id)}
                          className="rounded-md px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 dark:text-red-400 dark:hover:bg-red-950/40"
                        >
                          {deletingId === lead.id ? "…" : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </div>
  );
}
