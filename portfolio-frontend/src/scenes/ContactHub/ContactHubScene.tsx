import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { contactInfo } from "@/data/contact";
import { submitContactForm } from "@/lib/contactClient";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useSceneAccent } from "@/hooks/useSceneAccent";


type Status = "idle" | "submitting" | "success" | "error";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = { name: "", email: "", subject: "", message: "" };

export default function ContactHubScene() {
   usePageMeta("Contact Hub", "Get in touch.");
    useSceneAccent("#d9769a"); // rose
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!EMAIL_RE.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (!form.subject.trim()) next.subject = "Subject is required.";
    if (form.message.trim().length < 10) next.message = "Message should be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;

    setStatus("submitting");
    try {
      await submitContactForm(form);
      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  function field(name: keyof FormState) {
    return {
      value: form[name],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setForm((prev) => ({ ...prev, [name]: e.target.value })),
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
    };
  }

  return (
    <main className="min-h-screen bg-base-bg text-base-text font-body pt-20 pb-24 px-6">
      <div className="max-w-xl mx-auto">
        <Link to="/" className="text-base-muted text-sm hover:text-base-text focus:text-base-text focus:outline-none focus:underline">
          ← Back to map
        </Link>

        <h1 className="font-display text-3xl mt-6 mb-2">Contact Hub</h1>
        <p className="text-base-muted mb-2">{contactInfo.email}</p>
        {contactInfo.availability && <p className="text-base-muted text-sm mb-10">{contactInfo.availability}</p>}

        {status === "success" ? (
          <div role="status" className="border border-base-surface p-6 text-center space-y-2">
            <p className="font-display text-lg">Message sent</p>
            <p className="text-base-muted text-sm">Thanks for reaching out — I'll get back to you soon.</p>
            <button onClick={() => setStatus("idle")} className="text-sm underline underline-offset-4 mt-2">
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm mb-1">Name</label>
              <input id="name" type="text" {...field("name")} className="w-full bg-transparent border border-base-surface px-3 py-2 text-sm focus:outline-none focus:border-base-text" />
              {errors.name && <p id="name-error" className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm mb-1">Email</label>
              <input id="email" type="email" {...field("email")} className="w-full bg-transparent border border-base-surface px-3 py-2 text-sm focus:outline-none focus:border-base-text" />
              {errors.email && <p id="email-error" className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm mb-1">Subject</label>
              <input id="subject" type="text" {...field("subject")} className="w-full bg-transparent border border-base-surface px-3 py-2 text-sm focus:outline-none focus:border-base-text" />
              {errors.subject && <p id="subject-error" className="text-red-400 text-xs mt-1">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="message" className="block text-sm mb-1">Message</label>
              <textarea id="message" rows={5} {...field("message")} className="w-full bg-transparent border border-base-surface px-3 py-2 text-sm focus:outline-none focus:border-base-text resize-none" />
              {errors.message && <p id="message-error" className="text-red-400 text-xs mt-1">{errors.message}</p>}
            </div>

            {status === "error" && serverError && (
              <p role="alert" className="text-red-400 text-sm">{serverError}</p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full border border-base-text px-4 py-2.5 text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-base-text hover:text-base-bg focus:outline-none focus:bg-base-text focus:text-base-bg transition-colors"
            >
              {status === "submitting" ? "Sending…" : "Send message"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}