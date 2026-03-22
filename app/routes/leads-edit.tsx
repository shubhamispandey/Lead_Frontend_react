import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { LeadForm } from "~/components/LeadForm";
import { Spinner } from "~/components/Spinner";
import { FlashMessage } from "~/components/FlashMessage";
import { ApiError } from "~/services/api";
import { getLead, updateLead, type Lead, type LeadPayload } from "~/services/leadsService";
import type { Route } from "./+types/leads-edit";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Edit lead — LeadManager" }];
}

export default function LeadsEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const leadId = id ? Number.parseInt(id, 10) : NaN;

  const [lead, setLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (Number.isNaN(leadId)) {
      setError("Invalid lead");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await getLead(leadId);
      setLead(data);
    } catch (err) {
      const msg =
        err instanceof ApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : "Could not load lead";
      setError(msg);
      setLead(null);
    } finally {
      setLoading(false);
    }
  }, [leadId]);

  useEffect(() => {
    void load();
  }, [load]);

  async function handleUpdate(payload: LeadPayload) {
    if (Number.isNaN(leadId)) return;
    await updateLead(leadId, payload);
    navigate("/leads", {
      state: { banner: "Lead updated successfully." },
    });
  }

  if (loading) {
    return <Spinner label="Loading lead" />;
  }

  if (error || !lead) {
    return (
      <div className="mx-auto max-w-xl space-y-4">
        <FlashMessage tone="error" message={error ?? "Lead not found"} />
        <button
          type="button"
          onClick={() => navigate("/leads")}
          className="text-sm font-medium text-brand-600 hover:underline dark:text-brand-400"
        >
          ← Back to leads
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-surface-900 dark:text-white">
          Edit lead
        </h1>
        <p className="mt-1 text-sm text-surface-600 dark:text-surface-400">
          Update details for {lead.name}.
        </p>
      </div>
      <LeadForm
        initial={lead}
        submitLabel="Save changes"
        onSubmit={handleUpdate}
        onCancel={() => navigate("/leads")}
      />
    </div>
  );
}
