// Edit this collection to update the portfolio.
export const CASES = [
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
