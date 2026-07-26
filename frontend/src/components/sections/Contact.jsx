import { useState } from "react";
import { toast } from "sonner";
import { ArrowUpRight, Download, Github, Linkedin, Mail, Loader2 } from "lucide-react";
import SectionHeader from "@/components/sections/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import api, { formatApiErrorDetail } from "@/lib/api";
import { PROFILE, PROJECT_TYPES } from "@/data/content";

const EMPTY = { name: "", email: "", project_type: "", message: "", honeypot: "" };

export default function Contact({ onResume }) {
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.project_type || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      await api.post("/contact", form);
      toast.success("Message sent! Deepak will get back to you shortly.");
      setForm(EMPTY);
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || "Failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" data-testid="contact-section" className="py-28 md:py-40 bg-bone">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <SectionHeader number="07" kicker="Contact" title="Let's talk about your project." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: intro + socials + resume */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-lg md:text-xl text-ink-secondary leading-relaxed mb-8">
                Whether you need a smart contract audited, a Fabric network architected, or a
                production-grade RAG system — tell me what you&apos;re building.
              </p>
              <button
                onClick={onResume}
                data-testid="contact-resume-btn"
                className="group inline-flex items-center gap-2 bg-ink text-bone px-6 py-4 rounded-full font-medium mb-10 transition-transform hover:scale-[0.97]"
              >
                <Download size={18} />
                Download Resume
              </button>

              <div className="space-y-3">
                <a href={`mailto:${PROFILE.email}`} data-testid="contact-email-link"
                  className="flex items-center gap-3 text-ink-secondary hover:text-ink transition-colors">
                  <Mail size={18} className="text-cobalt" /> {PROFILE.email}
                </a>
                <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" data-testid="contact-github-link"
                  className="flex items-center gap-3 text-ink-secondary hover:text-ink transition-colors">
                  <Github size={18} className="text-cobalt" /> GitHub
                </a>
                <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" data-testid="contact-linkedin-link"
                  className="flex items-center gap-3 text-ink-secondary hover:text-ink transition-colors">
                  <Linkedin size={18} className="text-cobalt" /> LinkedIn
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <form onSubmit={submit} className="space-y-6" data-testid="contact-form">
                {/* honeypot */}
                <input
                  type="text" tabIndex={-1} autoComplete="off"
                  value={form.honeypot} onChange={(e) => set("honeypot", e.target.value)}
                  className="hidden" aria-hidden="true"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name" className="font-mono-label text-xs uppercase tracking-widest text-ink-tertiary">Name</Label>
                    <Input id="name" data-testid="contact-name-input" value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      placeholder="Jane Doe"
                      className="mt-2 h-12 rounded-xl border-ink/15 bg-surface focus-visible:ring-cobalt" />
                  </div>
                  <div>
                    <Label htmlFor="email" className="font-mono-label text-xs uppercase tracking-widest text-ink-tertiary">Email</Label>
                    <Input id="email" type="email" data-testid="contact-email-input" value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      placeholder="jane@company.com"
                      className="mt-2 h-12 rounded-xl border-ink/15 bg-surface focus-visible:ring-cobalt" />
                  </div>
                </div>

                <div>
                  <Label className="font-mono-label text-xs uppercase tracking-widest text-ink-tertiary">Project Type</Label>
                  <Select value={form.project_type} onValueChange={(v) => set("project_type", v)}>
                    <SelectTrigger data-testid="contact-project-type" className="mt-2 h-12 rounded-xl border-ink/15 bg-surface focus:ring-cobalt">
                      <SelectValue placeholder="Select a project type" />
                    </SelectTrigger>
                    <SelectContent>
                      {PROJECT_TYPES.map((t) => (
                        <SelectItem key={t} value={t} data-testid={`project-type-${t}`}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="message" className="font-mono-label text-xs uppercase tracking-widest text-ink-tertiary">Message</Label>
                  <Textarea id="message" data-testid="contact-message-input" value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                    rows={6} placeholder="Tell me about your project, timeline and goals…"
                    className="mt-2 rounded-xl border-ink/15 bg-surface focus-visible:ring-cobalt resize-none" />
                </div>

                <button
                  type="submit" disabled={loading}
                  data-testid="contact-submit-btn"
                  className="group inline-flex items-center gap-2 bg-cobalt text-white px-8 py-4 rounded-full font-medium transition-transform hover:scale-[0.98] disabled:opacity-60"
                >
                  {loading ? <Loader2 size={18} className="animate-spin" /> : <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
                  {loading ? "Sending…" : "Send Message"}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
