"use client";

import * as React from "react";
import { toast } from "sonner";
import { LoaderCircleIcon, SendIcon } from "lucide-react";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// "What are you making?" rather than "Topic": a vague "help" message is the
// most common one, and this is the question that turns it into something we
// can act on.
export const CUSTOM_TOPIC = "A custom design request";
export const CONTACT_TOPICS = [
  "A wedding or engagement invitation",
  "A birthday or party invitation",
  "A greeting card (Eid, Diwali, …)",
  CUSTOM_TOPIC,
  "Premium or payment",
  "Something isn't working",
  "Other",
] as const;

const selectClass =
  "h-9 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";
const textareaClass =
  "w-full resize-y rounded-lg border border-input bg-transparent p-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

const PLACEHOLDER = {
  general: "What is the occasion? What style do you have in mind? If something isn't working, what did you click and what happened? Any language is fine.",
  custom: "The occasion and date, the colours or style you want, who it's for, and the language. Describe a design you saw and liked, or paste a link above. Any language is fine.",
};

export function ContactForm({ defaultTopic }: { defaultTopic?: string }) {
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    phone: "",
    category: (defaultTopic && (CONTACT_TOPICS as readonly string[]).includes(defaultTopic) ? defaultTopic : CONTACT_TOPICS[0]) as string,
    reference: "",
    message: "",
    website: "", // honeypot
  });
  const [busy, setBusy] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const custom = form.category === CUSTOM_TOPIC;

  function set(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || form.message.trim().length < 10) {
      toast.error("Please add your name, email, and a few words about what you need.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Couldn't send your message.");
      setSent(true);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-border bg-muted/30 p-6 text-center">
        <p className="font-heading text-lg font-semibold">{custom ? "Thanks — your request is in." : "Thanks — your message is on its way."}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {custom ? `We'll send a quote to ${form.email.trim()}, usually the same day.` : `We'll reply to ${form.email.trim()} as soon as we can.`}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <input type="text" name="website" value={form.website} onChange={(e) => set("website", e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="c-category">What are you making?</Label>
        <select id="c-category" value={form.category} onChange={(e) => set("category", e.target.value)} className={selectClass}>
          {CONTACT_TOPICS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="c-name">Name</Label>
          <Input id="c-name" value={form.name} onChange={(e) => set("name", e.target.value)} required autoComplete="name" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="c-email">Email</Label>
          <Input id="c-email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} required autoComplete="email" />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="c-phone">WhatsApp number</Label>
        <p className="-mt-1 text-xs text-muted-foreground">Optional — if you&apos;d rather we reply there.</p>
        <Input id="c-phone" type="tel" inputMode="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" placeholder="+92 300 1234567" />
      </div>

      {custom && (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="c-reference">A design you like</Label>
          <p className="-mt-1 text-xs text-muted-foreground">Optional — a link to an Instagram post, a video, a Pinterest pin or any invitation you saw.</p>
          <Input id="c-reference" type="url" inputMode="url" value={form.reference} onChange={(e) => set("reference", e.target.value)} placeholder="https://" />
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="c-message">{custom ? "Describe the design" : "Tell us more"}</Label>
        <textarea
          id="c-message"
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          rows={6}
          required
          placeholder={custom ? PLACEHOLDER.custom : PLACEHOLDER.general}
          className={textareaClass}
        />
      </div>

      <Button type="submit" disabled={busy} className="w-fit">
        {busy ? <LoaderCircleIcon className="animate-spin" /> : <SendIcon />}
        {busy ? "Sending…" : custom ? "Request a quote" : "Send message"}
      </Button>
    </form>
  );
}
