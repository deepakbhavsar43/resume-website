// Static content for Deepak Bhavsar — Portfolio v2

export const PROFILE = {
  name: "Deepak Bhavsar",
  role: "Blockchain & GenAI Engineer",
  tagline: "6+ years building enterprise-grade distributed systems and LLM applications.",
  availability: "Available for Freelance & Full-Time",
  avatar:
    "https://images.pexels.com/photos/29376747/pexels-photo-29376747.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  resumeName: "Deepak-Bhavsar-Resume.pdf",
  email: "deepakbhavsar43@gmail.com",
  socials: {
    github: "https://github.com/deepakbhavsar",
    linkedin: "https://linkedin.com/in/deepakbhavsar",
    stackoverflow: "https://stackoverflow.com/users/deepakbhavsar",
  },
};

export const STATS = [
  { value: 6, suffix: "+", label: "Years building distributed systems" },
  { value: 8, suffix: "+", label: "Enterprise blockchain POCs shipped" },
  { value: 90, suffix: "%", label: "BNPL settlement time reduction" },
  { value: 8890, suffix: "+", label: "Stack Overflow reputation" },
];

export const ABOUT_NARRATIVE = [
  "I started where a lot of engineers do — shipping WordPress sites and Android apps, obsessed with how things actually work under the hood.",
  "That curiosity pulled me into machine learning as an intern, then deep into blockchain: modelling real business processes as immutable, verifiable state across organizations.",
  "Today I lead GenAI work — RAG pipelines, LLM agents and production-grade LLM applications — while still architecting enterprise Hyperledger Fabric networks. I live at the intersection of trust systems and intelligence.",
];

export const MANIFESTO = [
  {
    n: "01",
    title: "Trust is engineered, not assumed.",
    body: "Distributed ledgers only matter when they encode real consensus between parties. I design chaincode and networks around the actual business dispute, not the buzzword.",
  },
  {
    n: "02",
    title: "LLMs are systems, not magic.",
    body: "Reliable GenAI comes from grounding, validation and observable state machines — retrieval, structured outputs and guardrails beat clever prompts every time.",
  },
  {
    n: "03",
    title: "Ship measurable impact.",
    body: "90% less reconciliation time. 60% better query accuracy. Every project I take on is judged by the number that moved, not the demo that looked nice.",
  },
];

export const CASE_STUDIES = [
  {
    id: "bnpl-hyperledger",
    label: "Hyperledger Fabric · Fintech",
    title: "BNPL Settlement Framework on Hyperledger Fabric",
    metric: "90%",
    metricLabel: "reduction in settlement time",
    note: "Enterprise engagement · source under NDA",
    image:
      "https://images.unsplash.com/photo-1686061593213-98dad7c599b9?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
    problem:
      "In Buy-Now-Pay-Later, every settlement touches merchants, lenders and payment networks — each keeping its own ledger. Reconciliation ran for days, generated constant disputes and left no shared audit trail.",
    approach:
      "I modelled each settlement as an immutable transaction on a permissioned Hyperledger Fabric network. Go chaincode enforced the settlement rules, and every party ran an endorsing peer so agreement was cryptographic rather than manual.",
    stack: ["Hyperledger Fabric", "Go Chaincode", "CouchDB", "Docker", "Node SDK"],
    impact: [
      "90% reduction in settlement & reconciliation time",
      "One shared, tamper-evident source of truth for all parties",
      "Fully auditable trail that satisfied compliance out of the box",
    ],
  },
  {
    id: "nl-to-sql",
    label: "GenAI · RAG",
    title: "NL-to-SQL Data Explorer with GPT-4",
    metric: "60%",
    metricLabel: "accuracy improvement",
    note: "Enterprise engagement · source under NDA",
    image:
      "https://images.unsplash.com/photo-1763718528755-4bca23f82ac3?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
    problem:
      "Non-technical teams needed answers from the warehouse, but out-of-the-box LLM SQL hallucinated columns and joins — so nobody trusted it for a real decision.",
    approach:
      "I built a schema-grounded RAG pipeline: retrieve the relevant tables via embeddings, inject a compact schema with few-shot examples, generate SQL, then run an EXPLAIN validation and self-correction pass before anything executes.",
    stack: ["GPT-4", "LangChain", "PostgreSQL", "pgvector", "FastAPI"],
    impact: [
      "60% improvement in natural-language query accuracy",
      "True self-serve analytics for non-technical teams",
      "Validation layer removed hallucinated queries entirely",
    ],
  },
  {
    id: "supply-chain",
    label: "Blockchain · Traceability",
    title: "Blockchain Supply Chain Traceability System",
    metric: "100%",
    metricLabel: "provenance visibility",
    note: "Enterprise engagement · source under NDA",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
    problem:
      "A manufacturer couldn't prove where components came from across a multi-tier supplier network — exposing them to compliance failures and counterfeit parts.",
    approach:
      "I designed an end-to-end traceability system that records every custody handoff on-chain, with QR-linked verification and role-based endorsement so each supplier signs off on its own step.",
    stack: ["Hyperledger Fabric", "Solidity", "IPFS", "React", "Node.js"],
    impact: [
      "End-to-end provenance from raw material to shelf",
      "Tamper-evident custody records at every tier",
      "Instant counterfeit detection via on-chain verification",
    ],
  },
  {
    id: "nova-deus",
    label: "Web3 · DAO",
    title: "Nova Deus — Web3 E-commerce DAO",
    metric: "DAO",
    metricLabel: "community-governed storefront",
    note: "Client engagement · source under NDA",
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
    problem:
      "A creator collective wanted a storefront the community actually owned — where listings, treasury and revenue splits are decided on-chain, with no central gatekeeper.",
    approach:
      "I built a DAO-governed e-commerce dApp: on-chain proposals and voting, treasury smart contracts, Snapshot integration for gasless governance and wallet-native checkout.",
    stack: ["Solidity", "ERC-20/721", "Snapshot", "The Graph", "Next.js", "Ethers.js"],
    impact: [
      "Community-governed listings and treasury",
      "Transparent, automatic on-chain revenue splits",
      "Gas-optimized ERC-standard contracts",
    ],
  },
];

export const SERVICES = [
  {
    id: "smart-contracts",
    title: "Smart Contract Development & Audits",
    desc: "Production Solidity across ERC-20/721/1155, gas optimization and security-first audits that catch reentrancy, overflow and access-control bugs before mainnet.",
    tags: ["Solidity", "ERC Standards", "Security Audits"],
  },
  {
    id: "hyperledger",
    title: "Hyperledger Fabric Consulting",
    desc: "Architecture, chaincode and network design for permissioned enterprise blockchains — from channel topology to endorsement policies and CI/CD.",
    tags: ["Fabric", "Chaincode", "Enterprise"],
  },
  {
    id: "genai-rag",
    title: "GenAI / RAG Application Development",
    desc: "Grounded, reliable LLM applications — retrieval pipelines, vector search, evaluation harnesses and the guardrails that make GenAI production-ready.",
    tags: ["RAG", "Embeddings", "Evaluation"],
  },
  {
    id: "llm-agents",
    title: "LLM Agent Systems",
    desc: "Deterministic, debuggable agent workflows with LangChain & LangGraph — tool use, structured outputs and human-in-the-loop checkpoints.",
    tags: ["LangChain", "LangGraph", "Tool Use"],
  },
];

export const SKILL_GROUPS = [
  { title: "Blockchain — Private", skills: ["Hyperledger Fabric", "Chaincode (Go)", "CouchDB", "Fabric CA", "Endorsement Policies"] },
  { title: "Blockchain — Public", skills: ["Solidity", "Ethers.js", "Hardhat", "The Graph", "Snapshot", "IPFS"] },
  { title: "GenAI / LLM", skills: ["GPT-4", "LangChain", "LangGraph", "RAG", "pgvector", "Embeddings"] },
  { title: "Backend", skills: ["FastAPI", "Node.js", "Python", "Go", "REST", "WebSockets"] },
  { title: "Databases", skills: ["PostgreSQL", "MongoDB", "CouchDB", "Redis"] },
  { title: "Cloud", skills: ["AWS", "GCP", "Docker", "Kubernetes", "CI/CD"] },
  { title: "Security", skills: ["Smart Contract Audits", "Reentrancy", "Access Control", "Key Management"] },
];

export const PROJECTS = [
  { title: "NFT Marketplace", desc: "Full-stack ERC-721 marketplace with lazy minting & royalties.", tag: "Web3", repo: "https://github.com/deepakbhavsar" },
  { title: "Get Smart Token", desc: "ERC-20 utility token with vesting & staking contracts.", tag: "DeFi", repo: "https://github.com/deepakbhavsar" },
  { title: "Snapshot Integration", desc: "Off-chain gasless governance voting for a DAO treasury.", tag: "Governance", repo: "https://github.com/deepakbhavsar" },
  { title: "RAG Knowledge Bot", desc: "Enterprise document Q&A with citation-grounded answers.", tag: "GenAI", repo: "https://github.com/deepakbhavsar" },
  { title: "On-chain Traceability", desc: "QR-linked provenance verification for supply chains.", tag: "Blockchain", repo: "https://github.com/deepakbhavsar" },
  { title: "LLM Agent Playground", desc: "LangGraph-based multi-tool agent with observability.", tag: "Agents", repo: "https://github.com/deepakbhavsar" },
];

export const ACHIEVEMENTS = [
  { title: "Hackathon Winner", desc: "1st place — enterprise blockchain track.", year: "2023" },
  { title: "Google Cloud DevJam", desc: "Top national ranking in cloud engineering challenge.", year: "2022" },
  { title: "Stack Overflow", desc: "8,890+ reputation across blockchain & Python tags.", year: "Ongoing" },
  { title: "Hyperledger Certified", desc: "Certified Fabric Administrator & Developer.", year: "2021" },
];

export const TESTIMONIALS = [
  {
    quote:
      "Deepak is the rare engineer who understands both the cryptographic depth of blockchain and the pragmatism of shipping. He architected our settlement framework end-to-end and cut reconciliation time dramatically. He raises the bar for everyone around him.",
    author: "Former CEO",
    role: "Enterprise Blockchain Firm",
  },
];

export const MARQUEE_ITEMS = [
  "Hyperledger Fabric",
  "Solidity",
  "GPT-4",
  "LangGraph",
  "RAG Pipelines",
  "Smart Contract Audits",
  "FastAPI",
  "The Graph",
  "Distributed Systems",
  "LLM Agents",
];

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
];

export const PROJECT_TYPES = [
  "Smart Contract Development",
  "Smart Contract Audit",
  "Hyperledger Fabric Consulting",
  "GenAI / RAG Application",
  "LLM Agent System",
  "Full-time Opportunity",
  "Other",
];
