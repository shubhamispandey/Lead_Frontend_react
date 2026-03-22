import { useState } from "react";
import type { Lead, LeadPayload } from "~/services/leadsService";
import { Button } from "~/components/Button";
import { SelectField } from "~/components/SelectField";
import { TextField } from "~/components/TextField";

const empty: LeadPayload = {
  name: "",
  email: "",
  phone: "",
  source: "",
  status: true,
};

export function LeadForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial?: Lead | null;
  submitLabel: string;
  onSubmit: (payload: LeadPayload) => Promise<void>;
  onCancel: () => void;
}) {
  const [values, setValues] = useState<LeadPayload>(() =>
    initial
      ? {
          name: initial.name,
          email: initial.email,
          phone: initial.phone,
          source: initial.source,
          status: initial.status,
        }
      : { ...empty },
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-xl space-y-6 rounded-2xl border border-surface-200/80 bg-white/80 p-8 shadow-(--shadow-card) backdrop-blur-sm dark:border-surface-700/80 dark:bg-surface-900/60 dark:shadow-(--shadow-card-dark)"
    >
      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200">
          {error}
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Name"
          id="name"
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          required
          autoComplete="name"
          className="sm:col-span-2"
        />
        <TextField
          label="Email"
          id="email"
          type="email"
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          required
          autoComplete="email"
          className="sm:col-span-2"
        />
        <TextField
          label="Phone"
          id="phone"
          type="tel"
          value={values.phone}
          onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
          required
          autoComplete="tel"
        />
        <TextField
          label="Source"
          id="source"
          value={values.source}
          onChange={(e) => setValues((v) => ({ ...v, source: e.target.value }))}
          required
          placeholder="e.g. Website, Referral"
        />
        <SelectField
          label="Status"
          id="status"
          value={values.status ? "active" : "inactive"}
          onChange={(e) =>
            setValues((v) => ({ ...v, status: e.target.value === "active" }))
          }
          options={[
            { value: "active", label: "Active" },
            { value: "inactive", label: "Inactive" },
          ]}
          className="sm:col-span-2"
        />
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <Button type="submit" disabled={submitting}>
          {submitting ? "Saving…" : submitLabel}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
