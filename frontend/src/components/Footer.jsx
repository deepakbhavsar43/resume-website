import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-ink text-bone" data-testid="footer">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-7">
            <p className="font-mono-label text-xs uppercase tracking-widest text-cobalt mb-6">
              Let&apos;s build something verifiable
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tighter leading-none">
              Blockchain &amp; GenAI,<br />engineered for impact.
            </h2>
          </div>
          <div className="md:col-span-5 flex flex-col justify-end gap-6">
            <div className="flex flex-wrap gap-4">
              <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" data-testid="footer-github"
                className="inline-flex items-center gap-2 border border-bone/20 px-5 py-3 rounded-full hover:border-bone/60 transition-colors">
                <Github size={18} /> GitHub
              </a>
              <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" data-testid="footer-linkedin"
                className="inline-flex items-center gap-2 border border-bone/20 px-5 py-3 rounded-full hover:border-bone/60 transition-colors">
                <Linkedin size={18} /> LinkedIn
              </a>
              <a href={PROFILE.socials.stackoverflow} target="_blank" rel="noreferrer" data-testid="footer-stackoverflow"
                className="inline-flex items-center gap-2 border border-bone/20 px-5 py-3 rounded-full hover:border-bone/60 transition-colors font-mono-label text-sm">
                Stack Overflow
              </a>
              <a href={`mailto:${PROFILE.email}`} data-testid="footer-email"
                className="inline-flex items-center gap-2 border border-bone/20 px-5 py-3 rounded-full hover:border-bone/60 transition-colors">
                <Mail size={18} /> Email
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-bone/15 flex flex-col md:flex-row justify-between gap-4 text-ink-tertiary">
          <p className="font-mono-label text-xs">© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <p className="font-mono-label text-xs">Built with FastAPI · React · MongoDB</p>
        </div>
      </div>
    </footer>
  );
}
