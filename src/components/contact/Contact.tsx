"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, LoaderCircle, Send, TriangleAlert } from "lucide-react";
import { contactSchema, fieldErrors, type ContactInput } from "@/lib/validation";
import { siteConfig, socialLinks } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { fadeUp, stagger, viewportOnce } from "@/animations/variants";

type Status = { kind: "idle" | "loading" | "success" | "error"; message?: string };
const EMPTY: ContactInput = { name: "", email: "", subject: "", message: "" };

export function Contact() {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInput, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const startedAt = useRef<number>(0);
  const honeypot = useRef<HTMLInputElement>(null);

  const set = (k: keyof ContactInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!startedAt.current) startedAt.current = Date.now();
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setStatus({ kind: "loading" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, website: honeypot.current?.value ?? "", startedAt: startedAt.current || Date.now() }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; fields?: typeof errors };
      if (res.ok) {
        setStatus({ kind: "success", message: "Message transmitted. I'll get back to you soon." });
        setValues(EMPTY);
        startedAt.current = 0;
      } else {
        if (json.fields) setErrors(json.fields);
        setStatus({
          kind: "error",
          message:
            json.error === "not_configured"
              ? siteConfig.email
                ? `The contact form isn't connected yet — please email ${siteConfig.email} directly.`
                : "The contact form isn't connected yet — please reach me on LinkedIn or GitHub."
              : json.error === "rate_limited"
                ? "Too many messages — please try again in a few minutes."
                : "Transmission failed. Please try again or email me directly.",
        });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error. Please try again or email me directly." });
    }
  }

  const field = (k: keyof ContactInput, label: string, type = "text", auto?: string) => (
    <div>
      <label htmlFor={`f-${k}`} className="label-mono mb-2 block">{label}</label>
      <input id={`f-${k}`} name={k} type={type} autoComplete={auto} value={values[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} className="input" required />
      {errors[k] && <p id={`e-${k}`} className="mt-1.5 text-xs text-alert">{errors[k]}</p>}
    </div>
  );

  return (
    <section id="contact" aria-labelledby="contact-title" className="section overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgb(157_92_255/0.15),transparent_60%)]" aria-hidden />
      <div className="container-x relative">
        <SectionHeading id="contact-title" index="08" kicker="Uplink // Connect" title="Open a" accent="secure channel." description="Have a role, a project or a security question? Send a transmission — or reach me on any channel below." />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <motion.ul variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={viewportOnce} className="flex flex-col gap-4">
            {socialLinks.map((s) => (
              <motion.li key={s.id} variants={fadeUp}>
                <a href={s.href} {...(s.id !== "email" ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="neon-border group flex items-center gap-4 rounded-lg bg-panel/70 p-5" data-cursor-label="Link">
                  <span className="grid h-12 w-12 place-items-center rounded-md border border-cyan/40 text-cyan transition-transform group-hover:rotate-6 group-hover:scale-110"><SocialIcon id={s.id} size={20} /></span>
                  <span>
                    <span className="block font-head font-bold uppercase tracking-wider">{s.label}</span>
                    <span className="block break-all font-mono text-xs text-muted">{s.handle}</span>
                  </span>
                </a>
              </motion.li>
            ))}
          </motion.ul>

          <motion.form variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} onSubmit={onSubmit} noValidate className="glass hud hud-corners relative flex flex-col gap-5 p-6 sm:p-8" aria-describedby="form-status">
            <div className="grid gap-5 sm:grid-cols-2">
              {field("name", "Name", "text", "name")}
              {field("email", "Email", "email", "email")}
            </div>
            {field("subject", "Subject")}
            <div>
              <label htmlFor="f-message" className="label-mono mb-2 block">Message</label>
              <textarea id="f-message" name="message" rows={6} value={values.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-message" : undefined} className="input resize-y" required />
              <div className="mt-1.5 flex justify-between text-xs">
                <span className="text-alert" id="e-message">{errors.message}</span>
                <span className="font-mono text-faint">{values.message.length}/5000</span>
              </div>
            </div>
            {/* Honeypot: hidden from humans and assistive tech */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="f-website">Website</label>
              <input ref={honeypot} id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button type="submit" disabled={status.kind === "loading"} className="btn btn-primary disabled:opacity-60" data-cursor-label="Send">
                {status.kind === "loading" ? <LoaderCircle size={16} className="animate-spin" aria-hidden /> : <Send size={16} aria-hidden />}
                {status.kind === "loading" ? "Transmitting…" : "Send message"}
              </button>
              {siteConfig.email && (
                <a href={`mailto:${siteConfig.email}`} className="font-mono text-xs text-muted hover:text-cyan">or email {siteConfig.email}</a>
              )}
            </div>
            <div id="form-status" role="status" aria-live="polite">
              <AnimatePresence>
                {(status.kind === "success" || status.kind === "error") && (
                  <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`flex items-start gap-2 rounded border p-3 text-sm ${status.kind === "success" ? "border-ok/40 bg-ok/5 text-ok" : "border-alert/40 bg-alert/5 text-alert"}`}>
                    {status.kind === "success" ? <CircleCheck size={16} className="mt-0.5 shrink-0" /> : <TriangleAlert size={16} className="mt-0.5 shrink-0" />}
                    {status.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
