import type {Article} from '../article-types.ts'

// Draft editorial content. Review each guide before publication.
export const guides: readonly Article[] = [
  {
    "slug": "how-to-assess-the-current-it-environment",
    "title": "How to assess the current IT environment",
    "category": "IT consulting",
    "read": "2 min read",
    "summary": "A useful IT assessment creates an evidence-based picture of assets, dependencies, risks and business needs.",
    "visual": "consulting",
    "sections": [
      {
        "title": "Build the inventory",
        "body": "Document applications, devices, networks, cloud accounts, licences, owners and critical dependencies. Include unsupported systems and manual workarounds discovered through interviews."
      },
      {
        "title": "Prioritize findings",
        "body": "Group gaps by business impact, urgency, remediation complexity and dependencies. Separate verified evidence from assumptions and ask owners to confirm the current state."
      },
      {
        "title": "Example",
        "body": "A growing organization may discover that billing depends on an unsupported server and a spreadsheet maintained by one employee. Both risks require attention, not merely a replacement hardware quote."
      },
      {
        "title": "Interview questions that reveal hidden dependencies",
        "body": "Ask each business owner which applications they use to complete daily work, what happens when those tools fail and which spreadsheets or manual handoffs are essential. Ask technical owners which services share identity, databases, network access or backup infrastructure. Request evidence of recent successful recovery exercises and the process for changing credentials."
      },
      {
        "title": "Make the assessment actionable",
        "body": "For each finding, document evidence, affected services, business consequence, recommended response, effort estimate and owner. An unsupported system may require a replacement plan, temporary safeguards or an exception approved by management. A missing system owner may be resolved with a governance decision rather than a new product. Divide the roadmap into immediate risk reduction, foundational improvements and longer-term investments, and distinguish items that require further discovery from confirmed gaps."
      },
      {
        "title": "Acceptance checks",
        "body": "Validate the inventory with system owners, agree a prioritized backlog and document open questions. Update the assessment as infrastructure or business processes change."
      }
    ],
    "relatedPath": "/services/it-consulting",
    "references": []
  },
  {
    "slug": "creating-an-it-budget-tied-to-business-outcomes",
    "title": "Creating an IT budget tied to business outcomes",
    "category": "IT consulting",
    "read": "2 min read",
    "summary": "An effective IT budget separates operating commitments, risk reduction and strategic investments with clear business justification.",
    "visual": "consulting",
    "sections": [
      {
        "title": "Understand costs",
        "body": "List recurring licences, cloud spending, support, connectivity, hardware renewal and staff effort. Identify contractual dates and dependencies. Estimate contingency using documented assumptions."
      },
      {
        "title": "Prioritize investments",
        "body": "Compare initiatives by expected benefit, risk reduction, total ownership cost and delivery capacity. Avoid counting speculative revenue or capacity savings as guaranteed cash savings."
      },
      {
        "title": "Example",
        "body": "A budget may allocate funds to renewing critical equipment, testing backups and automating manual reporting before purchasing an entirely new platform."
      },
      {
        "title": "Create a realistic total cost model",
        "body": "For each proposed investment, consider acquisition, implementation, training, recurring subscriptions, network and storage costs, support, security review and eventual replacement or exit. Separate costs that are committed under existing contracts from those that vary with usage. If savings are projected, document the process that must change for those savings to be realized."
      },
      {
        "title": "Use budget reviews as a decision process",
        "body": "Assign each initiative a business sponsor, delivery owner and measurable target. Review commitments and actual results together, rather than evaluating finance and technical progress in separate discussions. If a system modernization is delayed, assess whether interim support or risk mitigation requires funding. Include maintenance of existing services in the plan; allocating the entire budget to new functionality can undermine reliability and lead to larger unplanned expenses later."
      },
      {
        "title": "Acceptance checks",
        "body": "Review planned versus actual spending, verify benefits against baselines and assign owners for decisions. Reforecast when demand, currency or supplier costs materially change."
      }
    ],
    "relatedPath": "/services/it-consulting",
    "references": []
  },
  {
    "slug": "selecting-technology-vendors-with-clear-evaluation-criteria",
    "title": "Selecting technology vendors with clear evaluation criteria",
    "category": "IT consulting",
    "read": "1 min read",
    "summary": "A structured vendor assessment reduces dependence on sales presentations and helps compare solutions fairly.",
    "visual": "consulting",
    "sections": [
      {
        "title": "Specify requirements",
        "body": "Separate mandatory requirements from desirable features. Document workload, security, interoperability, support and exit needs. Define scoring criteria before reviewing proposals."
      },
      {
        "title": "Test assumptions",
        "body": "Request demonstrations using representative scenarios, compare total cost and review contractual terms. Verify references independently when available rather than treating logos as proof of capability."
      },
      {
        "title": "Example",
        "body": "For a reporting platform, score data-source connectivity, access controls, performance, support availability and migration effort using the same test scenarios across candidates."
      },
      {
        "title": "Acceptance checks",
        "body": "Document scores, evidence and residual risks. Confirm data export, support escalation and implementation responsibilities before signing an agreement."
      }
    ],
    "relatedPath": "/services/it-consulting",
    "references": []
  },
  {
    "slug": "what-a-managed-it-support-agreement-should-cover",
    "title": "What a managed IT support agreement should cover",
    "category": "IT consulting",
    "read": "1 min read",
    "summary": "A managed support agreement should clearly state supported systems, service hours, responsibilities and escalation arrangements.",
    "visual": "consulting",
    "sections": [
      {
        "title": "Define coverage",
        "body": "List included devices, applications, environments and activities. Identify exclusions such as major projects, unsupported equipment and third-party incidents. Specify which party owns credentials and configuration."
      },
      {
        "title": "Agree service expectations",
        "body": "Distinguish response targets from resolution commitments. Define severity levels, communication channels, reporting and maintenance windows. Document how additional work is approved."
      },
      {
        "title": "Example",
        "body": "A support arrangement might include business-hours incident triage and routine patch coordination, while major migrations and after-hours emergency coverage require separately agreed terms."
      },
      {
        "title": "Acceptance checks",
        "body": "Walk through sample incidents and confirm responsibilities and escalation paths. Review service reports and update scope when the customer's environment changes."
      }
    ],
    "relatedPath": "/services/it-consulting",
    "references": []
  },
  {
    "slug": "how-to-plan-a-digital-transformation-project",
    "title": "How to plan a digital transformation project",
    "category": "IT consulting",
    "read": "1 min read",
    "summary": "Digital transformation is most effective when it improves specific business processes rather than simply replacing existing software.",
    "visual": "consulting",
    "sections": [
      {
        "title": "Understand workflows",
        "body": "Map how work is currently performed, where delays occur and which outcomes matter to staff and customers. Identify constraints such as data quality, skills and existing contracts."
      },
      {
        "title": "Sequence delivery",
        "body": "Choose an initial process with a clear measurable goal. Fix foundational data and integration issues before dependent automation. Include user training, change communication and operational ownership."
      },
      {
        "title": "Example",
        "body": "A service business may begin by standardizing order intake, then integrate billing and reporting once the new process is reliable, instead of launching all changes simultaneously."
      },
      {
        "title": "Acceptance checks",
        "body": "Compare process time, error rate and user experience with the baseline. Obtain stakeholder acceptance and adjust subsequent phases based on observed results."
      }
    ],
    "relatedPath": "/services/it-consulting",
    "references": []
  },
  {
    "slug": "writing-clear-technical-acceptance-criteria",
    "title": "Writing clear technical acceptance criteria",
    "category": "IT consulting",
    "read": "1 min read",
    "summary": "Acceptance criteria describe observable evidence that a deliverable satisfies agreed requirements.",
    "visual": "consulting",
    "sections": [
      {
        "title": "Make requirements testable",
        "body": "Replace broad language such as fast, secure or user-friendly with measurable scenarios and relevant constraints. Identify who verifies each criterion and what evidence is needed."
      },
      {
        "title": "Cover failure modes",
        "body": "Include normal workflows, access restrictions, recoverability, validation errors and operational handover where applicable. Distinguish required release criteria from future enhancements."
      },
      {
        "title": "Example",
        "body": "A contact form criterion can require valid enquiries to reach the correct test mailbox, invalid input to be rejected and provider outages to display a truthful failure message."
      },
      {
        "title": "Acceptance checks",
        "body": "Trace each criterion to a requirement and test result, document exceptions and obtain authorized sign-off. Do not equate a successful build with complete business acceptance."
      }
    ],
    "relatedPath": "/services/it-consulting",
    "references": []
  },
  {
    "slug": "managing-technology-project-scope-changes",
    "title": "Managing technology project scope changes",
    "category": "IT consulting",
    "read": "1 min read",
    "summary": "Scope control helps teams understand how new requirements affect timeline, cost, risk and expected outcomes.",
    "visual": "consulting",
    "sections": [
      {
        "title": "Establish the baseline",
        "body": "Document agreed objectives, deliverables, exclusions, dependencies and acceptance criteria. Identify the decision-makers authorized to approve changes."
      },
      {
        "title": "Evaluate requests",
        "body": "Record each change, why it is needed and alternatives. Assess design, testing, operational and commercial impacts before approval. Update the roadmap and communicated commitments."
      },
      {
        "title": "Example",
        "body": "A customer requests a new integration after development has started. The team can assess interface availability, data permissions and delivery effort, then agree whether to add it now or schedule a later phase."
      },
      {
        "title": "Acceptance checks",
        "body": "Verify that accepted changes are reflected in requirements, tests and delivery plans. Keep rejected or deferred requests visible so stakeholders understand decisions."
      }
    ],
    "relatedPath": "/services/it-consulting",
    "references": []
  },
  {
    "slug": "building-an-it-asset-inventory-that-stays-useful",
    "title": "Building an IT asset inventory that stays useful",
    "category": "IT consulting",
    "read": "1 min read",
    "summary": "An asset inventory supports security, maintenance, budgeting and recovery when ownership and updates are reliable.",
    "visual": "consulting",
    "sections": [
      {
        "title": "Choose fields",
        "body": "Record unique identifiers, type, owner, location, lifecycle state, criticality and relevant dependencies. Link to support and licence information without storing passwords in the inventory."
      },
      {
        "title": "Maintain accuracy",
        "body": "Use discovery tools where appropriate and reconcile with purchasing and onboarding processes. Require updates when assets are transferred, retired or replaced."
      },
      {
        "title": "Example",
        "body": "A server record can identify hosted applications, operating-system support status and recovery requirements, allowing the team to plan an upgrade without overlooking a dependent service."
      },
      {
        "title": "Acceptance checks",
        "body": "Sample physical and cloud assets, find missing or duplicate records and verify retirement procedures. Assign owners for unresolved inventory gaps."
      }
    ],
    "relatedPath": "/services/it-consulting",
    "references": []
  },
  {
    "slug": "planning-technology-handover-and-operational-readiness",
    "title": "Planning technology handover and operational readiness",
    "category": "IT consulting",
    "read": "1 min read",
    "summary": "Project handover transfers knowledge, responsibility and support capabilities rather than merely delivering source code.",
    "visual": "consulting",
    "sections": [
      {
        "title": "Prepare documentation",
        "body": "Provide architecture diagrams, deployment instructions, configuration references, runbooks, access ownership and known limitations. Store sensitive credentials separately using approved methods."
      },
      {
        "title": "Transfer ownership",
        "body": "Train operators, identify support responsibilities and demonstrate maintenance and recovery tasks. Agree the process for changes, incidents and outstanding defects."
      },
      {
        "title": "Example",
        "body": "A newly deployed data pipeline should include job schedules, alert owners, reconciliation steps and safe replay instructions so operations can respond without relying on the original developer."
      },
      {
        "title": "Acceptance checks",
        "body": "Ask the receiving team to deploy, diagnose and recover a representative issue in a safe environment. Record remaining gaps before final acceptance."
      }
    ],
    "relatedPath": "/services/it-consulting",
    "references": []
  },
  {
    "slug": "business-continuity-planning-beyond-the-it-department",
    "title": "Business continuity planning beyond the IT department",
    "category": "IT consulting",
    "read": "1 min read",
    "summary": "Business continuity planning covers how essential operations continue when people, facilities, suppliers or technology are disrupted.",
    "visual": "consulting",
    "sections": [
      {
        "title": "Identify critical processes",
        "body": "Assess the impact of interruptions over time, required staff, information, equipment and external dependencies. Define acceptable interruption and manual workarounds with business owners."
      },
      {
        "title": "Coordinate plans",
        "body": "Connect technology recovery with alternative communications, staffing, supplier arrangements and customer updates. Identify who authorizes plan activation and return to normal operations."
      },
      {
        "title": "Example",
        "body": "If an order system becomes unavailable, a distributor might use an approved temporary intake process while restoring service, then reconcile all transactions entered during the interruption."
      },
      {
        "title": "Acceptance checks",
        "body": "Exercise a realistic disruption, verify communication and fallback processes, and record recovery gaps. Review plans after major operational changes."
      }
    ],
    "relatedPath": "/services/it-consulting",
    "references": []
  }
]
