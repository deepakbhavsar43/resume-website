import type { APIRoute } from "astro";
import { PROFILE, SEO, PROJECTS, EXPERIENCE } from "../data/site";
import { absUrl } from "../lib/url";

// llms.txt: a short, Markdown index of this site for LLMs and AI assistants. Spec: https://llmstxt.org
export const GET: APIRoute = ({ site }) => {
  const links = PROFILE.socials.filter((s) => s.href);
  const current = EXPERIENCE[0];
  const md = `# ${PROFILE.name}

> ${PROFILE.summary}

${PROFILE.name} is an ${PROFILE.role} at ${current.company} (${current.period}), based in ${PROFILE.location}. ${PROFILE.relocation}. ${PROFILE.availability}. Best contact: ${PROFILE.email}.

Recent work: ${PROJECTS.filter((p) => p.kind === "GenAI").slice(0, 4).map((p) => p.title).join(", ")}.

## Profile

- [Full profile in Markdown](${absUrl(site, "llms-full.txt")}): experience, projects, skills, awards, certifications and education in one file
- [Résumé (PDF)](${absUrl(site, PROFILE.resume)}): 2-page résumé
- [Portfolio website](${absUrl(site)}): ${SEO.description}

## Contact

- [Email](mailto:${PROFILE.email})
${links.map((s) => `- [${s.label}](${s.href})`).join("\n")}
`;
  return new Response(md, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
