// Edit this collection to update the portfolio.
export const PROJECTS = [
  {
    slug: "ghana",
    route: "ghanaconnect",
    title: "GhanaConnect",
    category: "Real-time communications",
    visual: "ghana",
    summary:
      "A diaspora-sponsored mobile communications platform for families in Ghana, with messaging, voice and video calling.",
    status: "Mobile platform",
    stack: "React Native · Expo · Supabase · LiveKit",
    problem:
      "Cross-border communication should be straightforward for families, including those who need help accessing mobile connectivity.",
    approach:
      "GhanaConnect combines mobile messaging, real-time voice and video, recipient management and subscriptions. Expo and React Native power the app; Supabase provides Postgres, authentication and Edge Functions; LiveKit handles real-time media.",
    flow: ["Mobile app", "Supabase / subscriptions", "LiveKit media"],
    links: [["Visit GhanaConnect", "https://app.ghanaconnect.com"]],
  },
  {
    slug: "edgerag",
    route: "edgerag",
    title: "EdgeRAG",
    category: "Developer tooling · Applied AI",
    visual: "edgerag",
    summary:
      "A self-hostable document knowledge assistant with citations, abstention, and support ticket creation.",
    status: "Open-source project",
    stack: "Cloudflare Workers · Workers AI · Vectorize · D1 · R2 · React",
    problem:
      "At UT Dallas I built a support agent that answered from a supplied knowledge base and created tickets for questions beyond it. EdgeRAG extends that pattern into a self-hostable tool.",
    approach:
      "Users upload PDFs or Markdown into collections and ask questions. The system retrieves relevant material and responds with source citations. When the supplied documents lack an answer, it can abstain and create a support ticket through tool calling.",
    flow: [
      "Document upload",
      "Store & index",
      "Retrieve evidence",
      "Answer / escalate",
    ],
    links: [["My GitHub", "https://github.com/MannyE"]],
  },
  {
    slug: "spill",
    route: "spill",
    title: "Spill",
    category: "Civic technology",
    visual: "spill",
    summary:
      "A nonpartisan, source-grounded assistant for exploring congressional voting records.",
    status: "In development · Target Q1 2027",
    stack:
      "Next.js · TypeScript · Python · Supabase / pgvector · Claude · Twilio SMS",
    problem:
      "Public voting records can be difficult to navigate. Spill aims to make congressional information more accessible without losing its source context.",
    approach:
      "As founding engineer, I’m building a system combining official-record ingestion, source-grounded answers, citations, evaluations and abstention guardrails, with an SMS interface through Twilio.",
    flow: [
      "Official records",
      "Python ingestion",
      "Search & retrieval",
      "Web / SMS",
    ],
  },
];
