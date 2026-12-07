import type { APIRoute } from "astro";
import { PROFILE, SEO, ABOUT, STATS, PROJECTS, EXPERIENCE, SKILLS, AWARDS, CERTIFICATIONS, EDUCATION } from "../data/site";
import { absUrl } from "../lib/url";

// llms-full.txt: the whole profile as one Markdown document, so an LLM can answer questions
// about Deepak without crawling or rendering the animated site.
export const GET: APIRoute = ({ site }) => {
  const links = PROFILE.socials.filter((s) => s.href);
  const md = `# ${PROFILE.name}: ${PROFILE.roleLong}

> ${PROFILE.summary}

## Quick facts

- **Name:** ${PROFILE.name}
- **Role:** ${PROFILE.role}, currently at ${EXPERIENCE[0].company} (${EXPERIENCE[0].period})
- **Location:** ${PROFILE.location}
- **Relocation:** ${PROFILE.relocation}
- **Status:** ${PROFILE.availability}
- **Email:** ${PROFILE.email}
${links.map((s) => `- **${s.label}:** ${s.href}`).join("\n")}
- **Website:** ${absUrl(site)}
- **Résumé (PDF):** ${absUrl(site, PROFILE.resume)}

## About

${ABOUT}

## Highlights

${STATS.map((s) => `- ${s.prefix ?? ""}${s.value}${s.suffix}: ${s.label}`).join("\n")}

## Experience

${EXPERIENCE.map(
  (j) => `### ${j.company} · ${j.role}

${j.period} · ${j.place}

${j.points.map((p) => `- ${p}`).join("\n")}

Stack: ${j.stack.join(", ")}`,
).join("\n\n")}

## Selected projects

Most client work is under NDA, so client names are omitted.

${PROJECTS.map(
  (p) => `### ${p.title} (${p.kind}${p.period ? `, ${p.period}` : ""})

${p.blurb}${p.metric ? ` **Result: ${p.metric.value} ${p.metric.label}.**` : ""}

${p.points.map((pt) => `- ${pt}`).join("\n")}

Stack: ${p.stack.join(", ")} · At: ${p.where}`,
).join("\n\n")}

## Skills

${SKILLS.map((g) => `- **${g.title}:** ${g.items.join(", ")}`).join("\n")}

## Awards and recognition

${AWARDS.map((a) => `- ${a.title}${a.detail ? `: ${a.detail}` : ""} (${a.year})`).join("\n")}

## Certifications

${CERTIFICATIONS.map((c) => `- ${c.title} (${c.by})`).join("\n")}

## Education

${EDUCATION.map((e) => `- ${e.title}, ${e.period}`).join("\n")}

## Keywords

${SEO.keywords.join(", ")}
`;
  return new Response(md, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
