import type {Article} from '../article-types.ts'

// Draft editorial content. Review each guide before publication.
export const guides: readonly Article[] = [
  {
    "slug": "choosing-a-cloud-provider-for-business-workloads",
    "title": "Choosing a cloud provider for business workloads",
    "category": "Cloud & DevOps",
    "read": "2 min read",
    "summary": "Select cloud services using workload requirements, operational capabilities and total cost rather than brand familiarity alone.",
    "visual": "cloud",
    "sections": [
      {
        "title": "Identify constraints",
        "body": "Document data location needs, latency, availability, software licensing and existing skills. List required managed services and integration points. Distinguish requirements from preferences."
      },
      {
        "title": "Compare equivalent architectures",
        "body": "Price compute, storage, network traffic, support and operational effort for comparable designs. Include backup and recovery rather than comparing a single virtual-machine price."
      },
      {
        "title": "Example",
        "body": "A company running relational databases and Windows applications might compare managed database options, identity integration and licensing arrangements across providers using the same workload and traffic assumptions."
      },
      {
        "title": "Create a comparison sheet",
        "body": "For each candidate provider, record required regions, network architecture, managed service compatibility, identity integration, backup mechanisms, expected support tier and staff training. Separate mandatory criteria from scored preferences. Include a realistic data egress scenario, because a design that moves large datasets out of the provider can have a different cost profile from one that retains processing within it."
      },
      {
        "title": "Avoid premature complexity",
        "body": "A multi-cloud deployment can reduce some concentration risks but also requires additional skills, configuration, monitoring and testing. It is not a substitute for tested recovery. Choose an alternative provider only when an actual requirement warrants maintaining another environment. Before deciding, ask how application data, infrastructure definitions and operational records could be exported if the relationship ends. Verify contractual, privacy and residency questions with the relevant owners rather than assuming regional availability alone establishes compliance."
      },
      {
        "title": "Acceptance checks",
        "body": "Run a representative pilot, test recovery and measure performance and billing. Record portability requirements and an exit plan before selecting a provider."
      }
    ],
    "relatedPath": "/services/cloud-devops",
    "references": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
      }
    ]
  },
  {
    "slug": "what-belongs-in-a-cloud-landing-zone",
    "title": "What belongs in a cloud landing zone?",
    "category": "Cloud & DevOps",
    "read": "2 min read",
    "summary": "A landing zone establishes shared identity, networking, logging, billing and security foundations before application teams deploy workloads.",
    "visual": "cloud",
    "sections": [
      {
        "title": "Set boundaries",
        "body": "Choose account, subscription or project separation for production, development and shared services. Define who can provision resources and which configurations must be centrally enforced."
      },
      {
        "title": "Establish guardrails",
        "body": "Configure identity federation, privileged access, network routing, central logging, budget alerts and approved regions. Store repeatable configuration in version control and document exception handling."
      },
      {
        "title": "Example",
        "body": "A business can provision separate development and production environments using the same baseline, while restricting production access and collecting security events in a dedicated account."
      },
      {
        "title": "Decisions to make before deployment",
        "body": "Identify where shared DNS, private connectivity, security telemetry and recovery tools belong. Decide which environments can communicate, which users can create resources and which settings are centrally managed. Document account or project naming, ownership and cost allocation. Consider how new teams receive approved infrastructure without bypassing the baseline."
      },
      {
        "title": "Keep guardrails maintainable",
        "body": "A policy should have an owner, documented purpose and a way to test it against intended deployments. Provide a controlled exception process for legitimate requirements. Overly restrictive guardrails without an escalation path can delay work and encourage unsafe workarounds. Periodically check whether existing resources still comply with approved configuration, including changes made before new policies were introduced. Treat recovery of identity and centralized management as part of the landing-zone design, not a separate task to address later."
      },
      {
        "title": "Acceptance checks",
        "body": "Deploy a test workload, attempt a prohibited configuration, verify logs and billing allocation, and test emergency access. A landing zone should be maintained as a product, not a one-off setup."
      }
    ],
    "relatedPath": "/services/cloud-devops",
    "references": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
      }
    ]
  },
  {
    "slug": "infrastructure-as-code-for-repeatable-deployments",
    "title": "Infrastructure as code for repeatable deployments",
    "category": "Cloud & DevOps",
    "read": "1 min read",
    "summary": "Infrastructure as code records desired infrastructure configuration in a form that can be reviewed, tested and reproduced.",
    "visual": "cloud",
    "sections": [
      {
        "title": "Version changes",
        "body": "Describe network, compute, storage and policy resources using supported infrastructure definitions. Keep configuration in version control, review planned changes and separate secrets from ordinary variables."
      },
      {
        "title": "Manage state",
        "body": "Protect state files and access, enable locking where appropriate and document how to import existing resources. Avoid concurrent changes and manual drift without a reconciliation procedure."
      },
      {
        "title": "Example",
        "body": "A team can define a staging network and application service once, then deploy a production variant using controlled environment parameters rather than recreating settings by hand."
      },
      {
        "title": "Acceptance checks",
        "body": "Apply changes in a test environment, detect drift, review planned deletions and test recovery from a failed apply. Never assume an infrastructure rollback is automatically safe for persistent data."
      }
    ],
    "relatedPath": "/services/cloud-devops",
    "references": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
      }
    ]
  },
  {
    "slug": "containers-or-virtual-machines-making-the-right-choice",
    "title": "Containers or virtual machines: making the right choice",
    "category": "Cloud & DevOps",
    "read": "1 min read",
    "summary": "Containers package applications with their dependencies; virtual machines provide a virtualized operating system boundary. Both can be appropriate.",
    "visual": "cloud",
    "sections": [
      {
        "title": "Match the workload",
        "body": "Assess application compatibility, isolation needs, deployment frequency, persistent state and support model. Legacy applications may be easier to maintain in virtual machines, while stateless services can benefit from containers."
      },
      {
        "title": "Consider operational overhead",
        "body": "Container images need vulnerability management, registry controls and runtime policies. Virtual machines require operating-system patching and configuration management. Neither removes the responsibility to operate securely."
      },
      {
        "title": "Example",
        "body": "A legacy reporting tool with an operating-system dependency might remain on a VM while a new API is deployed as a container with a separate managed database."
      },
      {
        "title": "Acceptance checks",
        "body": "Measure startup time, resource usage, isolation and recovery. Test updates and rollbacks using representative workloads before standardizing on either approach."
      }
    ],
    "relatedPath": "/services/cloud-devops",
    "references": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
      }
    ]
  },
  {
    "slug": "when-does-a-team-need-kubernetes",
    "title": "When does a team need Kubernetes?",
    "category": "Cloud & DevOps",
    "read": "1 min read",
    "summary": "Kubernetes can coordinate containerized workloads at scale, but its operational complexity may outweigh benefits for a small application portfolio.",
    "visual": "cloud",
    "sections": [
      {
        "title": "Identify the problem",
        "body": "Consider whether workloads require scheduling, service discovery, horizontal scaling, complex rollout patterns or a common platform for many teams. Simpler managed container services may be sufficient."
      },
      {
        "title": "Account for ownership",
        "body": "Plan cluster upgrades, workload identity, networking, ingress, resource limits, observability and persistent storage. Managed control planes still leave responsibility for application security and configuration."
      },
      {
        "title": "Example",
        "body": "Three low-traffic internal applications might run on a managed application platform. A larger organization with dozens of independent services and dedicated platform engineers may benefit from a standardized cluster."
      },
      {
        "title": "Acceptance checks",
        "body": "Pilot deployments, scaling and recovery, measure team effort and compare costs against a simpler alternative. Adopt orchestration when specific needs justify it."
      }
    ],
    "relatedPath": "/services/cloud-devops",
    "references": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
      }
    ]
  },
  {
    "slug": "building-a-reliable-ci-cd-pipeline",
    "title": "Building a reliable CI/CD pipeline",
    "category": "Cloud & DevOps",
    "read": "1 min read",
    "summary": "A delivery pipeline turns reviewed changes into tested, repeatable application releases with traceable artifacts.",
    "visual": "cloud",
    "sections": [
      {
        "title": "Define stages",
        "body": "Build once from a known commit, run relevant automated tests and dependency checks, then promote the resulting artifact through environments. Protect deployment credentials and production approval paths."
      },
      {
        "title": "Plan releases",
        "body": "Use environment-specific configuration and database migrations designed for compatibility. Define deployment health checks, rollback procedures and responsibility for failed releases."
      },
      {
        "title": "Example",
        "body": "A web application pipeline can run type checking, unit tests and a production build before deploying a preview. A successful preview can then be promoted using the same tested artifact where the platform supports it."
      },
      {
        "title": "Acceptance checks",
        "body": "Introduce a deliberately failing test, verify production deployment is blocked and rehearse rollback. Track deployment failures and recovery time rather than rewarding release volume alone."
      }
    ],
    "relatedPath": "/services/cloud-devops",
    "references": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
      }
    ]
  },
  {
    "slug": "cloud-cost-allocation-and-finops-basics",
    "title": "Cloud cost allocation and FinOps basics",
    "category": "Cloud & DevOps",
    "read": "1 min read",
    "summary": "Cloud financial management connects resource spending to the teams and business outcomes responsible for it.",
    "visual": "cloud",
    "sections": [
      {
        "title": "Create visibility",
        "body": "Group costs using consistent account boundaries, labels or tags. Allocate shared costs with documented rules and identify unallocated spending. Set alerts for unusual changes, not only monthly totals."
      },
      {
        "title": "Optimize based on evidence",
        "body": "Review idle resources, storage lifecycle, network egress and capacity utilization. Consider commitments only after demand is sufficiently predictable and understand cancellation constraints."
      },
      {
        "title": "Example",
        "body": "A development environment that runs overnight without users may be scheduled off if the workload permits it. Production capacity should instead be sized against measured demand and resilience requirements."
      },
      {
        "title": "Acceptance checks",
        "body": "Reconcile allocations to the bill, monitor unit cost and confirm that savings do not breach performance or recovery objectives."
      }
    ],
    "relatedPath": "/services/cloud-devops",
    "references": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
      }
    ]
  },
  {
    "slug": "designing-cloud-disaster-recovery-objectives",
    "title": "Designing cloud disaster recovery objectives",
    "category": "Cloud & DevOps",
    "read": "1 min read",
    "summary": "Recovery time and recovery point objectives describe acceptable interruption and data loss, respectively; architecture should follow business decisions about both.",
    "visual": "cloud",
    "sections": [
      {
        "title": "Classify services",
        "body": "Identify critical business processes, their dependencies and acceptable interruption. Decide how much recent data can be lost without unacceptable consequences. Include manual fallback where possible."
      },
      {
        "title": "Select a recovery pattern",
        "body": "Compare restore from backup, pilot-light, warm standby and active-active designs. Higher resilience can add cost, complexity and data consistency challenges."
      },
      {
        "title": "Example",
        "body": "A customer portal may use a standby application environment while an archival reporting system relies on backup restoration. Both require documented restoration order and access to configuration and keys."
      },
      {
        "title": "Acceptance checks",
        "body": "Run timed recovery exercises, verify business transactions and compare results with approved objectives. Update objectives and procedures when dependencies or workload size change."
      }
    ],
    "relatedPath": "/services/cloud-devops",
    "references": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
      }
    ]
  },
  {
    "slug": "observability-for-production-applications",
    "title": "Observability for production applications",
    "category": "Cloud & DevOps",
    "read": "1 min read",
    "summary": "Observability combines signals that help operators understand system behaviour and investigate failures.",
    "visual": "cloud",
    "sections": [
      {
        "title": "Choose useful signals",
        "body": "Track request rate, errors, latency and saturation alongside business events. Use logs for context, metrics for trends and traces for request paths where appropriate. Avoid unnecessary collection of personal information."
      },
      {
        "title": "Design alerts",
        "body": "Alert on user impact and sustained degradation rather than every transient spike. Set ownership, escalation and links to relevant runbooks. Maintain a dashboard that distinguishes symptom from suspected cause."
      },
      {
        "title": "Example",
        "body": "A checkout service can monitor successful orders, payment callback errors and latency between checkout and payment services using correlation identifiers."
      },
      {
        "title": "Acceptance checks",
        "body": "Simulate a downstream delay and verify an actionable alert, useful trace and documented response. Review noisy alerts and instrumentation gaps after incidents."
      }
    ],
    "relatedPath": "/services/cloud-devops",
    "references": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
      },
      {
        "title": "OpenTelemetry documentation",
        "url": "https://opentelemetry.io/docs/"
      }
    ]
  },
  {
    "slug": "service-level-objectives-for-business-applications",
    "title": "Service level objectives for business applications",
    "category": "Cloud & DevOps",
    "read": "1 min read",
    "summary": "A service level objective sets an internal target for a measurable aspect of service reliability over a defined period.",
    "visual": "cloud",
    "sections": [
      {
        "title": "Select an indicator",
        "body": "Measure outcomes users care about, such as successful valid requests or completion within a latency target. Define exclusions, the measurement window and data source."
      },
      {
        "title": "Use error budgets",
        "body": "Translate the objective into a tolerated amount of unreliability. Agree how budget consumption affects release decisions and prioritize improvements based on user impact."
      },
      {
        "title": "Example",
        "body": "A reporting API might target successful responses within an agreed time for valid requests over a rolling period. Scheduled maintenance and client-side errors must be treated according to documented definitions."
      },
      {
        "title": "Acceptance checks",
        "body": "Reproduce the indicator from telemetry, simulate a breach and verify notification. Keep internal objectives distinct from contractual guarantees and revisit unrealistic targets."
      }
    ],
    "relatedPath": "/services/cloud-devops",
    "references": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
      },
      {
        "title": "Google SRE — Service Level Objectives",
        "url": "https://sre.google/sre-book/service-level-objectives/"
      }
    ]
  },
  {
    "slug": "cloud-network-design-for-secure-connectivity",
    "title": "Cloud network design for secure connectivity",
    "category": "Cloud & DevOps",
    "read": "1 min read",
    "summary": "Cloud network architecture should connect required workloads while limiting unnecessary exposure and avoiding overlapping address space.",
    "visual": "cloud",
    "sections": [
      {
        "title": "Map connectivity",
        "body": "Document subnets, routes, on-premises networks, identity dependencies and external access requirements. Plan address ranges with future environments and integrations in mind."
      },
      {
        "title": "Control exposure",
        "body": "Separate public entry points from private workloads, restrict management access and monitor traffic. Use supported private connectivity where appropriate and account for name resolution and outbound dependencies."
      },
      {
        "title": "Example",
        "body": "A web service can expose an authenticated public endpoint while keeping its database in private networks with connections restricted to the application identity or network boundary."
      },
      {
        "title": "Acceptance checks",
        "body": "Verify legitimate transactions, denied access from unapproved networks and recovery after a connectivity interruption. Document route ownership and avoid undocumented emergency rules."
      }
    ],
    "relatedPath": "/services/cloud-devops",
    "references": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
      }
    ]
  },
  {
    "slug": "migrating-applications-with-a-reversible-cutover",
    "title": "Migrating applications with a reversible cutover",
    "category": "Cloud & DevOps",
    "read": "1 min read",
    "summary": "A reversible migration reduces risk by defining when to stop, roll back or continue before production traffic moves.",
    "visual": "cloud",
    "sections": [
      {
        "title": "Map dependencies",
        "body": "Identify databases, external APIs, background jobs, DNS, certificates, integrations and application owners. Decide whether data changes can be synchronized in both directions or require a write freeze."
      },
      {
        "title": "Rehearse cutover",
        "body": "Create a checklist with owners, maintenance communications, validation steps and decision deadlines. Plan data integrity checks and rollback conditions rather than relying on intuition during an outage."
      },
      {
        "title": "Example",
        "body": "A low-risk application can be deployed to the target environment, exercised with test data and exposed to a controlled traffic segment before a wider switch."
      },
      {
        "title": "Acceptance checks",
        "body": "Test the full rollback path, including data written after cutover, and document conditions under which rollback is no longer safe. Obtain business acceptance after validation."
      }
    ],
    "relatedPath": "/services/cloud-devops",
    "references": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
      }
    ]
  },
  {
    "slug": "designing-application-environments-for-teams",
    "title": "Designing application environments for teams",
    "category": "Cloud & DevOps",
    "read": "1 min read",
    "summary": "Separate environments reduce accidental production changes while preserving meaningful testing and repeatable releases.",
    "visual": "cloud",
    "sections": [
      {
        "title": "Choose boundaries",
        "body": "Define development, test, staging and production purposes. Separate credentials, permissions and data. Do not clone confidential production records into development unless properly authorized and protected."
      },
      {
        "title": "Keep them comparable",
        "body": "Use shared configuration templates and versioned deployment artifacts, with explicit differences in scale and external integrations. Test migrations and production-like behaviour in staging."
      },
      {
        "title": "Example",
        "body": "A contact API can use a restricted test email provider configuration in staging while production uses verified domain credentials and monitored delivery. Both run the same validation logic."
      },
      {
        "title": "Acceptance checks",
        "body": "Verify environment isolation, test configuration drift and confirm preview deployments cannot send messages to real customers unintentionally."
      }
    ],
    "relatedPath": "/services/cloud-devops",
    "references": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
      }
    ]
  },
  {
    "slug": "cloud-storage-lifecycle-and-archive-planning",
    "title": "Cloud storage lifecycle and archive planning",
    "category": "Cloud & DevOps",
    "read": "1 min read",
    "summary": "Storage tiers and lifecycle policies can reduce unnecessary cost, but recovery time, retrieval fees and retention obligations must be considered.",
    "visual": "cloud",
    "sections": [
      {
        "title": "Classify objects",
        "body": "Separate frequently used files, infrequently accessed records and long-term archives. Record how quickly each must be retrieved and whether deletion is permitted."
      },
      {
        "title": "Automate carefully",
        "body": "Apply lifecycle rules based on age, access or approved tags where supported. Protect critical versions, account for minimum storage duration and ensure legal holds or retention controls are respected."
      },
      {
        "title": "Example",
        "body": "An analytics platform may retain recent raw files in an immediately accessible tier while archiving older immutable partitions for controlled historical reprocessing."
      },
      {
        "title": "Acceptance checks",
        "body": "Retrieve an archived sample, measure time and charges, and test expiry on noncritical data. Review rules when the workload or retention policy changes."
      }
    ],
    "relatedPath": "/services/cloud-devops",
    "references": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
      }
    ]
  },
  {
    "slug": "a-practical-production-deployment-checklist",
    "title": "A practical production deployment checklist",
    "category": "Cloud & DevOps",
    "read": "1 min read",
    "summary": "A production release should be reproducible, observable and reversible, with acceptance criteria agreed before deployment.",
    "visual": "cloud",
    "sections": [
      {
        "title": "Prepare the release",
        "body": "Confirm tested code, dependency locks, environment configuration, database migrations and access permissions. Verify backups and rollback steps. Communicate timing and ownership to affected stakeholders."
      },
      {
        "title": "Validate after deployment",
        "body": "Check health endpoints, important user journeys, background jobs, logs and resource usage. Monitor errors and latency during an agreed observation period."
      },
      {
        "title": "Example",
        "body": "For a corporate website, test navigation, sitemap, responsive layouts and enquiry submission using authorized test addresses. A successful build alone does not confirm email delivery or external integrations."
      },
      {
        "title": "Acceptance checks",
        "body": "Record release version, validation evidence and any unresolved issues. Assign follow-up owners and roll back if predefined failure conditions occur."
      }
    ],
    "relatedPath": "/services/cloud-devops",
    "references": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/"
      }
    ]
  }
]
