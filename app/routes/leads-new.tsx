import { useNavigate } from "react-router";
import { LeadForm } from "~/components/LeadForm";
import { createLead, type LeadPayload } from "~/services/leadsService";
import type { Route } from "./+types/leads-new";

export function meta({}: Route.MetaArgs) {
  return [{ title: "New lead — LeadManager" }];
}

export default function LeadsNewPage() {
  const navigate = useNavigate();

  async function handleCreate(payload: LeadPayload) {
    await createLead(payload);
    navigate("/leads", {
      state: { banner: "Lead created successfully." },
    });
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-surface-900 dark:text-white">
          New lead
        </h1>
        <p className="mt-1 text-sm text-surface-600 dark:text-surface-400">
          Add a contact to your pipeline.
        </p>
      </div>
      <LeadForm
        submitLabel="Create lead"
        onSubmit={handleCreate}
        onCancel={() => navigate("/leads")}
      />
    </div>
  );
}
