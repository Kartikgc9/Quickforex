"use client";
import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { clsx } from "clsx";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "number" | "select" | "textarea";
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  defaultValue?: string;
  span?: 1 | 2;
  hint?: string;
};

export function EnquiryForm({
  topic,
  fields,
  submit,
  done = "Received. The team will confirm next steps and timing once your request is assigned.",
  consent,
  note,
  className,
}: {
  topic: string;
  fields: Field[];
  submit: string;
  done?: string;
  consent?: string;
  note?: React.ReactNode;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [err, setErr] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    setState("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ topic, ...data }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Request not sent");
      setState("sent");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Request not sent");
      setState("error");
    }
  }

  if (state === "sent")
    return (
      <div className={clsx("rounded-2xl bg-mint-wash p-6 flex gap-3", className)} role="status">
        <CheckCircle2 className="size-6 text-mint shrink-0" aria-hidden />
        <div>
          <p className="font-semibold text-ink">Request submitted</p>
          <p className="mt-1 text-sm">{done}</p>
        </div>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className={clsx("grid gap-4 sm:grid-cols-2", className)} noValidate={false}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {fields.map((f) => {
        const id = `${topic}-${f.name}`;
        const common = { id, name: f.name, required: f.required, placeholder: f.placeholder, defaultValue: f.defaultValue, className: "field" };
        return (
          <div key={f.name} className={f.span === 1 ? "" : f.type === "textarea" || f.span === 2 ? "sm:col-span-2" : ""}>
            <label htmlFor={id} className="label">{f.label}{f.required && <span className="text-cobalt"> *</span>}</label>
            {f.type === "select" ? (
              <select {...common}>{f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
            ) : f.type === "textarea" ? (
              <textarea {...common} rows={4} />
            ) : (
              <input {...common} type={f.type ?? "text"} min={f.type === "number" ? 1 : undefined} />
            )}
            {f.hint && <p className="hint">{f.hint}</p>}
          </div>
        );
      })}
      {consent && (
        <label className="sm:col-span-2 flex gap-3 text-sm leading-relaxed cursor-pointer">
          <input type="checkbox" name="consent" required className="mt-1 size-4 shrink-0 accent-[var(--color-cobalt)]" />
          <span>{consent}</span>
        </label>
      )}
      {state === "error" && <p className="sm:col-span-2 text-sm text-cobalt-deep font-medium" role="alert">{err}. Check the required fields and try again, or call us.</p>}
      <div className="sm:col-span-2">
        <button type="submit" disabled={state === "sending"} className="btn btn-primary w-full sm:w-auto disabled:opacity-70">
          {state === "sending" && <Loader2 className="size-4 animate-spin" aria-hidden />}
          {submit}
        </button>
        {note && <p className="hint mt-3">{note}</p>}
      </div>
    </form>
  );
}
