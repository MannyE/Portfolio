// Update these three collections as you add projects, case studies, and writing.
// Existing routes such as #diary and #post-edge-rag are intentionally retained.
const CASES = [
  {
    slug: "pallet-integration",
    title: "Connecting pallet scanners to cameras",
    category: "Enterprise integration",
    impact: "Six-figure deal supported",
    summary:
      "An event-driven AWS middleware integration linking third-party pallet scanners with Verkada cameras.",
    stack: "AWS serverless · REST APIs · Webhooks",
    problem:
      "A customer needed to connect existing pallet scanning workflows to camera events.",
    approach:
      "I designed and deployed middleware that receives third-party events and connects them to Verkada through APIs. The integration bridged separate systems without requiring the customer to replace its hardware.",
    result:
      "The Atlanta office’s largest proof of concept helped close a six-figure enterprise deal.",
    flow: ["Pallet scanner", "Event-driven middleware", "Verkada cameras"],
  },
  {
    slug: "edge-telemetry",
    title: "Fleet reliability at scale",
    category: "Cloud & data engineering",
    impact: "115M+ log events",
    summary:
      "A Python/SQL ingestion and analysis pipeline for finding failure patterns across a distributed edge fleet.",
    stack: "Python · SQL · AWS Athena",
    problem:
      "At fleet scale, device logs contain large volumes of repetitive signals; engineering teams need ways to isolate actionable fault patterns.",
    approach:
      "I built a pipeline that analyzed edge log events against more than 5,300 signatures, combining automated analysis, AI-assisted severity classification and human validation with Engineering. Distributed queries helped find validated failure signatures across 71,000 endpoints.",
    result:
      "The tooling flagged 4,000+ endpoints for replacement and supported reliability work across a fleet of more than 2 million cloud-connected devices.",
    flow: [
      "Edge telemetry",
      "Ingest & query",
      "Classify signatures",
      "Engineering validation",
    ],
  },
  {
    slug: "network-automation",
    title: "Automating network provisioning",
    category: "Network automation",
    impact: "1 week → 2 hours",
    summary:
      "Automated core routing and switching provisioning using Python and Ansible at UT Dallas.",
    stack: "Python · Ansible · Routing & switching",
    problem:
      "Network provisioning involved manual deployment cycles that took about a week.",
    approach:
      "I used Python and Ansible to automate core network provisioning, reducing repetitive configuration work.",
    result: "Deployment cycles were reduced from one week to two hours.",
    flow: ["Provisioning requirements", "Python / Ansible", "Network devices"],
  },
  {
    slug: "resident-safety",
    title: "Resident wandering detection",
    category: "Enterprise integration",
    impact: "Connected safety workflows",
    summary:
      "Integrated third-party sirens, strobes and cameras for a senior-care environment.",
    stack: "REST APIs · Webhooks · Cloud integrations",
    problem:
      "A senior-care customer needed a connected response when a resident wandered.",
    approach:
      "I designed an integration between third-party sirens and strobes and Verkada cameras using APIs and webhooks to connect the systems.",
    result:
      "The resulting proof of concept supported the customer’s resident-safety workflow.",
    flow: ["Detection event", "Integration", "Sirens / strobes / cameras"],
  },
  {
    slug: "support-portal",
    title: "Self-service developer support",
    category: "Full-stack development",
    impact: "58% faster resolution",
    summary:
      "A React portal with knowledge-base assistance and ticket creation for issues requiring escalation.",
    stack: "React · REST APIs · Knowledge-base assistant",
    problem:
      "Developers needed faster answers to common support requests and an escalation path for unresolved issues.",
    approach:
      "I developed a self-service portal with a support agent that answered using a supplied knowledge base and created tickets when a request fell outside it.",
    result: "Mean ticket resolution time dropped from six hours to 2.5 hours.",
    flow: ["Developer portal", "Knowledge base", "Answer or create ticket"],
  },
  {
    slug: "firmware-compliance",
    title: "Automating firmware compliance",
    category: "Infrastructure reliability",
    impact: "2,000+ devices",
    summary:
      "Multi-stage firmware rollout workflows for a distributed edge fleet.",
    stack: "Firmware workflows · Fleet operations",
    problem:
      "Devices required incremental firmware upgrades to reach compliance.",
    approach:
      "I implemented multi-stage rollouts to bring devices through successive upgrade stages rather than relying on a single upgrade step.",
    result: "More than 2,000 devices were brought into compliance.",
    flow: [
      "Device inventory",
      "Incremental upgrades",
      "Compliance verification",
    ],
  },
];
const PROJECTS = [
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
// Short editorial notes. Add dates and longer body text as you publish new entries.
// No invented publication dates or private customer implementation details.
const NOTES = [
  {
    slug: "network-provisioning",
    tag: "Networking",
    title: "From manual network changes to repeatable provisioning",
    excerpt:
      "Why automating network configuration is about consistency as much as speed.",
    body: "At UT Dallas, I automated core routing and switching provisioning with Python and Ansible, reducing deployment cycles from one week to two hours.<h2>Design considerations</h2><p>Automation works best when device inventory and intended configuration are explicit. Separating intent from execution makes repeat runs easier to reason about. Validation before and after a change helps catch errors, while rollback planning limits disruption.</p><h2>Key takeaway</h2><p>Speed matters, but repeatability, verification and predictable outcomes are just as important.</p>",
  },
  {
    slug: "event-driven-integrations",
    tag: "Software & integrations",
    title: "Connecting systems with event-driven integrations",
    excerpt: "How APIs and webhooks can bridge hardware and cloud platforms.",
    body: "Enterprise integrations often start with systems that already exist but do not speak the same language. My work at Verkada includes event-driven middleware connecting pallet scanners to cameras and connecting third-party safety equipment with cloud-managed devices.<h2>Design considerations</h2><p>Start by agreeing on the event contract: what happened, when it happened, and how it can be identified. Design for duplicate deliveries, transient failures and visibility into the state of each operation. Choose synchronous or asynchronous processing based on the latency and reliability requirements.</p><h2>Key takeaway</h2><p>A successful integration is not just a working API call. It is a workflow that customers can operate and troubleshoot.</p>",
  },
  {
    slug: "fleet-observability",
    tag: "Cloud & infrastructure",
    title: "Turning edge telemetry into actionable signals",
    excerpt:
      "What makes large-scale log analysis useful for reliability engineering?",
    body: "At Verkada I built Python and SQL tooling to analyze more than 115 million edge log events across 5,300+ signatures. The goal was to help engineering identify actionable failure patterns rather than merely collect data.<h2>Design considerations</h2><p>Normalize input, define meaningful signatures and distinguish recurring symptoms from root causes. Use aggregation to surface broad patterns, then examine representative examples. Human validation remains valuable when classifications carry operational consequences.</p><h2>Key takeaway</h2><p>Observability delivers value when teams can turn a signal into a defensible decision.</p>",
  },
  {
    slug: "technical-discovery",
    tag: "Solutions engineering",
    title: "From technical discovery to a useful proof of concept",
    excerpt:
      "A practical way to connect requirements, implementation and validation.",
    body: "Solutions engineering brings together customer discovery, architecture and hands-on implementation. At Verkada I partner with account executives and customer engineering teams from initial discovery through technical close.<h2>Design considerations</h2><p>Start with the business outcome and confirm the technical constraints. Define what the proof of concept must demonstrate and which success criteria are measurable. Build the smallest representative workflow, and document the assumptions and next steps.</p><h2>Key takeaway</h2><p>A good proof of concept answers a specific question for the customer rather than simply demonstrating every available feature.</p>",
  },
  {
    slug: "rate-limiting-ai-endpoints",
    tag: "Cloud & infrastructure",
    title: "Rate limiting AI endpoints",
    excerpt:
      "Protecting expensive endpoints and preserving service availability.",
    body: "AI requests often have variable latency and cost. Rate limiting can help prevent one client from exhausting shared resources.<h2>Design considerations</h2><p>Choose a rate limit identity that reflects the product (for example, account rather than IP alone). Combine request quotas with payload limits and consider concurrent work as well as requests per minute. Return clear 429 responses and retry guidance.</p><h2>Key takeaway</h2><p>Rate limiting is a reliability and cost-control mechanism, not only a security feature.</p>",
  },
  {
    slug: "grounded-abstention",
    tag: "Applied AI",
    title: "Grounded abstention",
    excerpt: "How to make an assistant acknowledge missing evidence.",
    body: "Retrieval-augmented assistants must handle cases where their source documents do not answer a question. EdgeRAG includes abstention and an escalation path through support ticket creation.<h2>Design considerations</h2><p>Evaluate retrieval quality, require evidence for generated claims, and test both answerable and unanswerable questions. A citation alone is not proof that the answer follows from the source.</p><h2>Key takeaway</h2><p>A useful knowledge assistant should be able to say it does not have enough evidence.</p>",
  },
  {
    slug: "hand-built-versus-managed-ai-search",
    tag: "Applied AI",
    title: "Hand-built versus managed AI search",
    excerpt:
      "When to assemble retrieval yourself and when to use a managed service.",
    body: "Retrieval systems involve ingestion, indexing, search, ranking and evaluation. Managed search may simplify infrastructure operations, while building the components can provide greater control.<h2>Design considerations</h2><p>Compare data access constraints, latency, operational burden, search quality, cost and the flexibility needed to customize retrieval. Evaluate both approaches against the same representative queries.</p><h2>Key takeaway</h2><p>The most useful architecture is the one that meets requirements and can be maintained by the team.</p>",
  },
  {
    slug: "edge-rag",
    tag: "Applied AI",
    title: "Building a knowledge assistant at the edge",
    excerpt:
      "How EdgeRAG brings document retrieval, inference and storage together on Cloudflare.",
    body: "EdgeRAG combines Workers, Workers AI, Vectorize, D1 and R2 with a React frontend. It extends the knowledge-base assistance and ticket escalation pattern I previously used at UT Dallas.<h2>Architecture</h2><p>Separate document storage, search indexing, application state and inference. Retrieval provides relevant context to the model; citations and abstention help keep responses tied to evidence.</p><h2>Key takeaway</h2><p>Moving an application to an edge platform does not eliminate system design decisions. Storage choices, observability, security and failure handling still matter.</p>",
  },
];
