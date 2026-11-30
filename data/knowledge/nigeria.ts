import type {Article} from '../article-types.ts'

// Draft editorial content. Review each guide before publication.
export const guides: readonly Article[] = [
  {
    "slug": "planning-it-infrastructure-for-intermittent-connectivity",
    "title": "Planning IT infrastructure for intermittent connectivity",
    "category": "Nigerian business technology",
    "read": "2 min read",
    "summary": "Organizations operating with variable connectivity can reduce disruption by designing explicit offline and degraded-service modes.",
    "visual": "consulting",
    "sections": [
      {
        "title": "Identify essential tasks",
        "body": "Determine which processes need real-time connectivity and which can safely queue or continue locally. Define the maximum acceptable delay and conflict handling when systems reconnect."
      },
      {
        "title": "Design for recovery",
        "body": "Use appropriate redundant connections, local caching or durable queues where justified. Make stale information visible and protect locally stored data. Test failover rather than assuming a backup link works."
      },
      {
        "title": "Example",
        "body": "A field team may record non-sensitive inventory movements locally and synchronize when connectivity returns, using unique event identifiers to avoid duplicate application."
      },
      {
        "title": "Compare resilience options",
        "body": "An additional internet connection only improves availability if the underlying failure modes are sufficiently independent and the network equipment can switch reliably. A local cache may help read-only tasks but can create privacy and freshness risks. A queue can preserve intended writes, but downstream systems must tolerate retries. Select safeguards for the actual business process rather than using every resilience pattern everywhere."
      },
      {
        "title": "Agree what users see when offline",
        "body": "For a customer-facing application, label unavailable features and stale balances or stock estimates clearly. For field workers, provide a visible queue of pending submissions and a safe method of recovering failed synchronization. Distinguish a locally recorded action from one accepted by the central system. Establish operational ownership for unresolved conflicts so employees do not create duplicate entries simply to make an error disappear."
      },
      {
        "title": "Acceptance checks",
        "body": "Simulate an extended outage and reconnection, measure recovery and verify data consistency. Evaluate connectivity contracts using observed availability at actual operating locations."
      }
    ],
    "relatedPath": "/services/it-consulting",
    "references": []
  },
  {
    "slug": "technology-planning-for-offices-with-power-interruptions",
    "title": "Technology planning for offices with power interruptions",
    "category": "Nigerian business technology",
    "read": "2 min read",
    "summary": "Reliable office technology requires coordinated power, network and application recovery arrangements tailored to critical workloads.",
    "visual": "consulting",
    "sections": [
      {
        "title": "Assess load and dependencies",
        "body": "Identify network equipment, workstations, servers and connectivity devices necessary for essential services. Ask qualified electrical professionals to assess safe power capacity, installation and maintenance."
      },
      {
        "title": "Prioritize continuity",
        "body": "Use appropriate backup power and safe shutdown arrangements for critical equipment, and document restart order. Consider hosted services where they reduce dependence on local equipment without introducing unacceptable connectivity risks."
      },
      {
        "title": "Example",
        "body": "A small office may prioritize its network equipment and essential workstations during an interruption while gracefully shutting down noncritical equipment according to approved procedures."
      },
      {
        "title": "Coordinate with qualified facilities staff",
        "body": "Power continuity decisions depend on electrical load, equipment characteristics, installation conditions and safety requirements. A qualified professional should specify suitable backup power, protection, ventilation and maintenance. IT staff should provide a list of essential services and the safe operating or shutdown requirements of their equipment. Do not improvise electrical connections or assume a backup source can support every connected device."
      },
      {
        "title": "Test the sequence, not just the equipment",
        "body": "A controlled continuity exercise should confirm whether network connectivity, name resolution, authentication and required applications recover in the correct order. Document who communicates an interruption, authorizes shutdown and confirms normal operation. Identify processes that need a temporary manual fallback while equipment restarts. Record actual recovery times and review whether changing workloads or equipment has altered the plan. The objective is dependable continuity of critical business activity, not simply keeping every device powered."
      },
      {
        "title": "Acceptance checks",
        "body": "With authorized facilities staff, exercise a controlled outage and verify safe shutdown, connectivity recovery and application consistency. Review maintenance and battery replacement schedules."
      }
    ],
    "relatedPath": "/services/it-consulting",
    "references": []
  },
  {
    "slug": "budgeting-for-technology-costs-across-currencies",
    "title": "Budgeting for technology costs across currencies",
    "category": "Nigerian business technology",
    "read": "1 min read",
    "summary": "Organizations purchasing imported equipment or foreign-currency software should model exchange-rate exposure and recurring obligations explicitly.",
    "visual": "consulting",
    "sections": [
      {
        "title": "Map payment currencies",
        "body": "Record licence renewals, cloud services, hardware orders and support contracts, including billing currency, payment frequency and contract terms. Distinguish one-time purchases from recurring expenses."
      },
      {
        "title": "Build scenarios",
        "body": "Estimate local-currency costs using several documented exchange-rate assumptions and include taxes, fees and renewal changes where applicable. Seek supplier quotations and finance input rather than relying on a single forecast."
      },
      {
        "title": "Example",
        "body": "A team comparing a hosted service billed in foreign currency with a local support arrangement can compare equivalent scope, payment timing and exposure under multiple budget scenarios."
      },
      {
        "title": "Acceptance checks",
        "body": "Review actual invoices against assumptions, track renewal dates and revise the forecast when costs materially change. Avoid reducing critical security or recovery controls solely to meet a short-term target."
      }
    ],
    "relatedPath": "/services/it-consulting",
    "references": []
  },
  {
    "slug": "a-privacy-readiness-checklist-for-nigerian-businesses",
    "title": "A privacy readiness checklist for Nigerian businesses",
    "category": "Nigerian business technology",
    "read": "1 min read",
    "summary": "Businesses handling personal data should identify their actual obligations and build practical controls around collection, use, sharing and retention.",
    "visual": "consulting",
    "sections": [
      {
        "title": "Map processing",
        "body": "Inventory personal data, purposes, systems, access roles, service providers and retention. Identify applicable obligations with qualified privacy or legal advisers using current official Nigerian guidance."
      },
      {
        "title": "Put controls into practice",
        "body": "Provide appropriate notices, manage access, minimize collection and establish procedures for requests, incidents and supplier assessments. Document the rationale for processing and avoid unnecessary personal data in test systems."
      },
      {
        "title": "Example",
        "body": "A business enquiry form may need contact details and project context but should discourage submission of identification documents, passwords or confidential customer records."
      },
      {
        "title": "Acceptance checks",
        "body": "Trace a test record from submission to deletion, verify access permissions and test an incident escalation. Review compliance questions with the responsible adviser; this guide is not legal advice."
      }
    ],
    "relatedPath": "/services/it-consulting",
    "references": [
      {
        "title": "Nigeria Data Protection Commission — official service portal",
        "url": "https://services.ndpc.gov.ng/"
      }
    ]
  },
  {
    "slug": "building-a-technology-roadmap-for-a-growing-nigerian-sme",
    "title": "Building a technology roadmap for a growing Nigerian SME",
    "category": "Nigerian business technology",
    "read": "1 min read",
    "summary": "A growing small business can improve technology reliability by sequencing essential controls and process improvements before expensive platform replacements.",
    "visual": "consulting",
    "sections": [
      {
        "title": "Assess practical constraints",
        "body": "Interview process owners about unreliable connections, manual records, device support, customer communication and cash flow. Identify which interruptions or errors cause the most business impact."
      },
      {
        "title": "Select achievable phases",
        "body": "Prioritize reliable identity, backups and device maintenance, then address high-value reporting and integration needs. Compare recurring costs, support skills and supplier terms before choosing tools."
      },
      {
        "title": "Example",
        "body": "A trading business might first standardize stock and invoice records, then introduce shared reporting and automate approved order handoffs once records are dependable."
      },
      {
        "title": "Acceptance checks",
        "body": "Agree a baseline for each improvement, verify that staff can operate it and document ongoing support costs. Revisit priorities as business volume and operating conditions change."
      }
    ],
    "relatedPath": "/services/it-consulting",
    "references": []
  }
]
