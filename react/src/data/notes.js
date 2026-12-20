// Edit this collection to update the portfolio.
export const NOTES = [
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
