// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site.
//  Every claim below is taken from Deepak's resumes (updated late 2026).
// ─────────────────────────────────────────────────────────────

export const PROFILE = {
  name: "Deepak Bhavsar",
  firstName: "Deepak",
  role: "AI Engineer",
  roleLong: "AI Engineer · LLM Applications & Agents",
  location: "Surat, Gujarat, India",
  relocation: "Open to relocation: Pune · Bengaluru · Hyderabad",
  availability: "Open to new opportunities",
  email: "deepakbhavsar43@gmail.com",
  timezone: "Asia/Kolkata",
  resume: "Deepak-Bhavsar-Resume.pdf",
  summary:
    "AI Engineer with 6+ years of experience, 3+ of them building Generative AI applications with OpenAI GPT-5, Gemini and Azure OpenAI: LangGraph agents, document extraction pipelines, RAG, NL → SQL and synthetic data. Previously built enterprise blockchain networks and smart contracts.",
  // Only links that are filled in are shown on the site.
  socials: [
    { label: "GitHub", href: "https://github.com/deepakbhavsar43" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/deepakbhavsar43/" },
    { label: "Stack Overflow", href: "https://stackoverflow.com/users/deepak-bhavsar?tab=profile" },
  ],
};

// Search / social / LLM metadata. Keep description under ~155 characters (Google truncates longer ones).
export const SEO = {
  title: "Deepak Bhavsar | AI Engineer: LLM Apps, LangGraph Agents & RAG",
  description:
    "AI Engineer in India with 6+ years' experience building LLM apps, LangGraph agents, RAG and NL→SQL on GPT-5, Gemini and Azure OpenAI. Open to AI roles.",
  keywords: [
    "Deepak Bhavsar",
    "AI Engineer",
    "Generative AI Engineer",
    "LLM Engineer",
    "LangGraph",
    "LangChain",
    "RAG",
    "AI agents",
    "NL to SQL",
    "Azure OpenAI",
    "OpenAI GPT-5",
    "Gemini",
    "Python",
    "FastAPI",
    "Hyperledger Fabric",
    "Solidity",
    "Surat",
    "India",
  ],
  employer: { name: "Zensar Technologies", url: "https://www.zensar.com" },
};

export const NAV = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { value: 6, suffix: "+", label: "Years in software engineering" },
  { value: 12, suffix: "+", label: "Enterprise GenAI POCs delivered" },
  { value: 60, prefix: "~", suffix: "%", label: "Better NL → SQL accuracy from metadata enrichment" },
  { value: 90, prefix: "~", suffix: "%", label: "Faster BNPL merchant settlement" },
];

export const ABOUT =
  "I build LLM systems that hold up in production: agents that check their own work and loop back to fill the gaps, extraction pipelines that turn messy PDFs into clean records, and NL → SQL tools that analysts actually trust. My background in blockchain taught me to engineer for correctness first, and I bring that habit to every GenAI system I ship.";

export const MARQUEE = [
  "LangGraph",
  "OpenAI GPT-5",
  "Agents",
  "Azure OpenAI",
  "Gemini",
  "RAG",
  "Playwright",
  "NL → SQL",
  "FastAPI",
  "Prompt Engineering",
  "Hyperledger Fabric",
  "Solidity",
];

export type Project = {
  id: string;
  kind: "GenAI" | "Blockchain";
  title: string;
  blurb: string;
  points: string[];
  metric?: { value: string; label: string };
  stack: string[];
  where: string;
  period?: string;
};

// Newest first
export const PROJECTS: Project[] = [
  {
    id: "agentic-testops",
    kind: "GenAI",
    title: "Agentic TestOps",
    blurb: "An agentic QA platform that turns user stories into reviewed test cases, then into runnable Playwright scripts.",
    points: [
      "LangGraph Testcase Agent refines stories, writes test cases and checks coverage with guardrails, looping back to fill gaps",
      "Script Agent generates Playwright scripts, validates them and runs a bounded self-repair loop",
      "Async APIs run each agent workflow and track its status and results",
    ],
    stack: ["LangGraph", "LangChain", "GPT-5", "Playwright", "TypeScript"],
    where: "Zensar",
    period: "2026",
  },
  {
    id: "document-workflow",
    kind: "GenAI",
    title: "Document Workflow Automation",
    blurb: "Backend services that read contracts, estimates, purchase orders and invoices, and route them through business workflows.",
    points: [
      "AI-assisted pipelines extract structured data from unstructured PDFs, with no manual re-entry",
      "API-driven review, approval and record linking against opportunities and quotes",
      "Database-backed tracking makes every document auditable",
    ],
    stack: ["Python", "GPT-5", "Gemini", "REST APIs", "SQL"],
    where: "Zensar",
    period: "2026",
  },
  {
    id: "document-explorer",
    kind: "GenAI",
    title: "Document Explorer",
    blurb: "A RAG and LangGraph document intelligence system.",
    points: [
      "Upload and index multi-format documents into isolated document sets",
      "LangGraph agents: retrieval → reranking → answer synthesis",
      "Tuned chunking, embeddings and hybrid search for retrieval quality",
    ],
    stack: ["LangGraph", "LangChain", "pgvector", "FastAPI"],
    where: "Zensar",
  },
  {
    id: "data-explorer",
    kind: "GenAI",
    title: "Data Explorer",
    blurb: "Business users ask questions in plain English and get SQL results as text and charts.",
    points: [
      "NL → SQL with GPT-4 and structured prompt engineering",
      "LLM-powered query optimizer that refines SQL before it runs",
      "AI-generated visualizations and insights in a React UI",
    ],
    stack: ["GPT-4", "Python", "Flask", "React", "SQL"],
    where: "Zensar",
    period: "2025",
  },
  {
    id: "code-modernization",
    kind: "GenAI",
    title: "Code Automation & Modernization",
    blurb: "Upload source code and get BRDs, technical designs, test cases, or the code migrated to a new target.",
    points: [
      "Structured prompts with embedded rules for consistent LLM output",
      "Code migration, including PL/SQL, and MD70 document generation",
      "Database format conversion using LLM-generated transformation rules",
    ],
    stack: ["Python", "Flask", "React", "Prompt Engineering"],
    where: "Zensar",
    period: "2024–25",
  },
  {
    id: "metadata-enrichment",
    kind: "GenAI",
    title: "Metadata Enrichment Engine",
    blurb: "Analyses and enriches database schemas so LLMs can write better SQL.",
    points: [
      "Schema enrichment pipeline feeding context-aware SQL generation",
      "Integrated Azure OpenAI GPT-4o with Postgres",
    ],
    metric: { value: "~60%", label: "better query accuracy" },
    stack: ["GPT-4o", "Postgres", "Python", "Flask"],
    where: "Zensar",
    period: "2024",
  },
  {
    id: "virtual-assistant",
    kind: "GenAI",
    title: "Enterprise Data Assistant",
    blurb: "A virtual assistant that answers natural-language questions over a client's Postgres and Oracle databases.",
    points: [
      "Stored table metadata and few-shot prompts for accurate answers",
      "Automated insights and visualizations for stakeholders",
    ],
    stack: ["Azure OpenAI", "FastAPI", "Oracle", "Postgres"],
    where: "Zensar",
    period: "2024",
  },
  {
    id: "synthetic-data",
    kind: "GenAI",
    title: "Synthetic Data Generator",
    blurb: "Multi-table, statistically realistic datasets built from user samples, with PII kept safe.",
    points: [
      "Schema relationship modelling, then SDV's HMA Synthesizer for multi-table generation",
      "Custom data types, filters and numeric ranges",
    ],
    metric: { value: "~40%", label: "faster testing & prototyping" },
    stack: ["SDV", "Azure OpenAI", "FastAPI", "Postgres"],
    where: "Zensar",
    period: "2023",
  },
  {
    id: "supply-chain",
    kind: "Blockchain",
    title: "Supply Chain Traceability",
    blurb: "Track a product through manufacturing, processing and distribution with one click.",
    points: [
      "JavaScript chaincode records and verifies every lifecycle step",
      "React + Node.js front end on a Dockerized Fabric network",
    ],
    stack: ["Hyperledger Fabric", "Chaincode (JS)", "React", "Docker"],
    where: "Zensar",
    period: "2023",
  },
  {
    id: "bnpl",
    kind: "Blockchain",
    title: "BNPL Settlement on Hyperledger Fabric",
    blurb: "Smart-contract settlement that replaces manual merchant reconciliation.",
    points: [
      "Multi-host Fabric network architecture deployed on AWS VMs",
      "Smart contracts automate reconciliation; Fabric SDK APIs for the UI",
    ],
    metric: { value: "~90%", label: "faster merchant settlement" },
    stack: ["Hyperledger Fabric", "Node.js", "AWS", "Fabric SDK"],
    where: "Zensar",
    period: "2022–23",
  },
  {
    id: "nova-deus",
    kind: "Blockchain",
    title: "Nova Deus: Web3 Marketplace DAO",
    blurb: "A Web3 e-commerce marketplace whose revenue funds DAO-run incubation and fundraising.",
    points: [
      "Solidity contracts for marketplace operations and DAO governance",
      "Token-weighted voting, integrated through Web3.js",
    ],
    stack: ["Solidity", "Ethereum", "Truffle", "Web3.js"],
    where: "Lapits",
    period: "2021–22",
  },
];

export const EXPERIENCE = [
  {
    company: "Zensar Technologies",
    role: "Software Engineer: Generative AI Engineer",
    period: "Jun 2022 – Present",
    place: "Pune, India",
    points: [
      "Lead GenAI initiatives at ZenLabs; delivered 12+ enterprise GenAI POCs across the Data, HR and Finance domains",
      "Built LangGraph agents for QA automation and GPT-5 / Gemini document-extraction pipelines (2026)",
      "Built NL → SQL, metadata enrichment, code modernization, synthetic data and an HR candidate-selection chatbot",
      "Blockchain R&D: BNPL settlement, supply chain traceability and an SSI identity POC on Hyperledger Fabric",
      "Mentored junior engineers in smart contracts, SSI and GenAI development",
    ],
    stack: ["Python", "LangGraph", "OpenAI GPT-5", "Gemini", "Azure OpenAI", "Hyperledger Fabric"],
  },
  {
    company: "Lapits Technologies",
    role: "Blockchain Developer",
    period: "Apr 2021 – Jun 2022",
    place: "Noida, India",
    points: [
      "Built NFT marketplaces and DeFi apps on Ethereum, Polygon, Avalanche and BSC",
      "Wrote ERC-20 / 721 / 721A / 1155 contracts, and audited them with Slither",
      "Shipped DAO tooling for Nova Deus, Get Smart Token and Seedify.Fund (Snapshot governance)",
    ],
    stack: ["Solidity", "Hardhat", "Truffle", "OpenZeppelin", "Snapshot"],
  },
  {
    company: "Rain Infotech",
    role: "Blockchain Developer",
    period: "Dec 2020 – Mar 2021",
    place: "Surat, India",
    points: [
      "Integrated the Coinbase Rosetta SDK to make a custom altcoin compatible with Coinbase",
      "Built Solidity smart contracts for fintech and tokenization R&D",
    ],
    stack: ["Solidity", "Rosetta SDK"],
  },
  {
    company: "1Rivet",
    role: "Machine Learning Engineer Intern",
    period: "Dec 2019 – May 2020",
    place: "Valsad, India",
    points: ["Built sentiment analysis models and classification pipelines for social media data"],
    stack: ["Python", "ML", "NLP"],
  },
];

export const SKILLS = [
  {
    title: "GenAI & LLMs",
    lead: true,
    items: ["OpenAI GPT-5", "Gemini", "Azure OpenAI", "GPT-4 / 4o", "LangGraph", "LangChain", "Agents", "RAG", "Prompt Engineering", "Few-shot / Zero-shot", "Hugging Face", "Snowflake Cortex"],
  },
  { title: "Backend", items: ["Python", "FastAPI", "Flask", "Node.js", "TypeScript", "REST APIs", "uv"] },
  { title: "Data & Vector", items: ["pgvector", "Postgres", "Oracle", "Azure Cognitive Search", "AWS OpenSearch", "Pinecone", "Snowflake", "MongoDB"] },
  { title: "Blockchain", items: ["Hyperledger Fabric", "Solidity", "ERC-20/721/721A/1155", "Hardhat", "Truffle", "OpenZeppelin", "Slither"] },
  { title: "Cloud & Tools", items: ["Docker", "AWS", "Azure", "Playwright", "Git", "JIRA"] },
  { title: "Also", wide: true, items: ["React", "JavaScript", "SDV", "PDF Processing", "Machine Learning", "NLP"] },
];

export const AWARDS = [
  { title: "Google Cloud DevJam Hands-on Challenge", detail: "Ranked 36th", year: "2020" },
  { title: "Artificial Intelligence & Deep Learning Hackathon", detail: "", year: "2020" },
  { title: "Gujarat Industrial Hackathon", detail: "", year: "2019" },
  { title: "Stack Overflow Contributor", detail: "9,500+ reputation · 40+ badges", year: "Ongoing" },
  { title: "Enterprise innovation showcases", detail: "Blockchain & GenAI POCs presented to global clients", year: "2023–24" },
];

export const CERTIFICATIONS = [
  { title: "Ignite AI / GenAI Academy: Pioneering GenAI & AI-Assisted Engineering", by: "Zensar" },
  { title: "Python Programming and Generative AI", by: "Zensar" },
  { title: "Artificial Intelligence and Machine Learning", by: "Skillsoft" },
  { title: "Blockchain Basics", by: "Coursera" },
];

export const EDUCATION = [
  { title: "B.Tech, Computer Engineering", period: "2017 – 2020" },
  { title: "Diploma, Computer Engineering", period: "2012 – 2015" },
];
