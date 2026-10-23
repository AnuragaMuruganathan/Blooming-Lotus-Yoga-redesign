"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { contact } from "@/content/site";

const topics = ["Yoga Retreats", "Yoga Teacher Training", "Meditation Retreats", "Online Courses", "Other"];

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const field =
  "mt-2 w-full rounded-2xl border border-line bg-ivory px-4 py-3 text-base text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink-soft/60 focus:border-amber focus:shadow-[0_0_0_4px_rgb(252_175_68/0.2)] aria-[invalid=true]:border-red-600";

/** No backend: the enquiry opens WhatsApp, pre-filled, to our bookings line. */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") || "General enquiry");
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 5) next.message = "Please write a short message.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    const text = `Hi Blooming Lotus Yoga! I'm ${name} (${email}).\nTopic: ${topic}\n\n${message}`;
    window.open(`${contact.whatsappHref}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  }

  return (
    <form noValidate onSubmit={onSubmit} className="card flex h-full flex-col gap-4 p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="name-err" />
        </Field>
        <Field label="Email" name="email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className={field}
            aria-invalid={!!errors.email}
            aria-describedby="email-err"
          />
        </Field>
      </div>
      <Field label="What is your question about?" name="topic">
        <select id="topic" name="topic" defaultValue="" className={`${field} cursor-pointer`}>
          <option value="">Choose a topic (optional)</option>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <Field label="Message" name="message" error={errors.message} className="flex flex-1 flex-col">
        <textarea
          id="message"
          name="message"
          rows={4}
          className={`${field} min-h-24 flex-1 resize-y`}
          aria-invalid={!!errors.message}
          aria-describedby="message-err"
        />
      </Field>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber px-7 font-bold text-ink transition-colors hover:bg-amber-hover active:scale-[0.98]"
        >
          Send via WhatsApp <Send aria-hidden className="size-4" />
        </button>
        <p role="status" className="text-sm text-ink-soft">
          {sent ? "Opening WhatsApp — we'll reply within 24 hours." : "We respond to all enquiries within 24 hours."}
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  className = "",
  children,
}: {
  label: string;
  name: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="text-sm font-bold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-err`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
