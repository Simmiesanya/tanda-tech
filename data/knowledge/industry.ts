import type {Article} from '../article-types.ts'

// Draft editorial content. Review each guide before publication.
export const guides: readonly Article[] = [
  {
    "slug": "transaction-reconciliation-for-financial-technology-platforms",
    "title": "Transaction reconciliation for financial technology platforms",
    "category": "Industry technology",
    "read": "2 min read",
    "summary": "Reconciliation identifies differences between recorded transactions and external settlement records before they become unresolved financial discrepancies.",
    "visual": "integration",
    "sections": [
      {
        "title": "Define transaction identity",
        "body": "Map internal references, provider references, amount, currency and status. Distinguish initiated, authorized, settled, reversed and disputed transactions using documented business rules."
      },
      {
        "title": "Build exception workflows",
        "body": "Compare independent records by stable identifiers and agreed reporting windows. Classify missing entries, amount mismatches and timing differences. Restrict access to financial records and audit adjustments."
      },
      {
        "title": "Example",
        "body": "A payment platform compares its daily ledger with provider settlement reports. A transaction marked successful internally but absent from settlement remains an exception until verified."
      },
      {
        "title": "Choose matching rules with finance",
        "body": "A common approach is to first match on unique provider references, then verify amount, currency and status. When identifiers differ, use an approved mapping table or additional reconciliation rules, and send ambiguous matches to human review. Never automatically close a difference just because two values happen to match. Define how processing fees and partial settlements are represented."
      },
      {
        "title": "Treat corrections as controlled transactions",
        "body": "A discrepancy may reflect timing rather than a true financial loss. Keep the original internal and external records, document the reason for any adjustment and apply correction through an authorized process. Financial reports should distinguish reconciled, pending and disputed amounts. Track exception ageing and escalation, including a deadline for reviewing stale items. Confirm the business definition of a completed transaction with finance and risk owners before designing dashboard totals or automation."
      },
      {
        "title": "Acceptance checks",
        "body": "Test reversals, duplicate callbacks, partial settlements and late reports. Reconcile counts and balances and obtain finance sign-off on exception handling."
      }
    ],
    "relatedPath": "/industries/financial-services",
    "references": []
  },
  {
    "slug": "designing-transaction-monitoring-for-financial-services",
    "title": "Designing transaction monitoring for financial services",
    "category": "Industry technology",
    "read": "2 min read",
    "summary": "Transaction monitoring should identify unusual activity for appropriate review while preserving evidence and protecting sensitive financial information.",
    "visual": "integration",
    "sections": [
      {
        "title": "Establish context",
        "body": "Identify transaction types, customer segments, expected behaviours and relevant risk indicators. Work with authorized risk and compliance owners to define review priorities and obligations."
      },
      {
        "title": "Design review queues",
        "body": "Use documented rules or evaluated models, maintain explainable reasons for alerts and avoid treating every alert as proof of wrongdoing. Limit access to sensitive records and track reviewer decisions."
      },
      {
        "title": "Example",
        "body": "A monitoring system may flag a transaction whose pattern differs substantially from previous activity. A trained reviewer evaluates the context and follows approved procedures before making a decision."
      },
      {
        "title": "Distinguish alerts from conclusions",
        "body": "A monitoring threshold can highlight activity requiring review but does not establish intent or wrongdoing. Record the rule or model version, relevant indicators and the evidence available at the time. Define appropriate escalation and decision authority with the institution's risk, legal and compliance owners. Avoid exposing sensitive monitoring details to unauthorized users."
      },
      {
        "title": "Test the monitoring process end to end",
        "body": "Use controlled examples with known outcomes, including legitimate unusual transactions and scenarios that should trigger review. Evaluate both missed cases and unnecessary alerts, because excessive alerts can overwhelm analysts. Assess changes in transaction patterns and the impact of threshold adjustments before deployment. Record reviewer decisions and correction procedures, and review whether data delays or missing sources are distorting the monitoring result. Actual regulatory requirements depend on the institution and must be established with qualified compliance personnel."
      },
      {
        "title": "Acceptance checks",
        "body": "Measure false alerts, detection performance on representative labelled examples and time to review. Test auditability, access controls and escalation paths."
      }
    ],
    "relatedPath": "/industries/financial-services",
    "references": []
  },
  {
    "slug": "protecting-healthcare-information-in-integrated-systems",
    "title": "Protecting healthcare information in integrated systems",
    "category": "Industry technology",
    "read": "1 min read",
    "summary": "Healthcare integrations must balance availability of information for authorized care workflows with confidentiality and integrity.",
    "visual": "integration",
    "sections": [
      {
        "title": "Map record flows",
        "body": "Identify systems that hold patient records, authorized roles and reasons for sharing data. Use reliable patient identifiers and handle uncertain matches through approved review rather than automatic merging."
      },
      {
        "title": "Design safeguards",
        "body": "Minimize transferred fields, enforce access controls, secure transport and record access events. Consult relevant privacy and clinical governance owners before changes affecting patient care."
      },
      {
        "title": "Example",
        "body": "A laboratory interface can transmit validated results to an authorized clinical record system with patient matching checks and explicit handling of unmatched results."
      },
      {
        "title": "Acceptance checks",
        "body": "Use synthetic records to test mismatches, unauthorized access, missing results and service interruptions. Confirm that staff can follow safe fallback procedures."
      }
    ],
    "relatedPath": "/industries/healthcare",
    "references": []
  },
  {
    "slug": "improving-healthcare-operational-reporting",
    "title": "Improving healthcare operational reporting",
    "category": "Industry technology",
    "read": "1 min read",
    "summary": "Operational reporting can help healthcare managers understand service demand and capacity without unnecessarily exposing identifiable patient information.",
    "visual": "integration",
    "sections": [
      {
        "title": "Choose operational measures",
        "body": "Define appointment volumes, waiting periods, resource availability and service completion with the relevant owners. Document exclusions, timestamps and how corrections are handled."
      },
      {
        "title": "Build privacy-aware models",
        "body": "Use aggregated or appropriately de-identified reporting where possible. Restrict detailed data and avoid reporting small groups in ways that could reveal individuals."
      },
      {
        "title": "Example",
        "body": "A clinic dashboard may show appointment demand by service and time window, enabling staffing decisions without displaying patient names or clinical histories."
      },
      {
        "title": "Acceptance checks",
        "body": "Reconcile figures with scheduling records, verify access restrictions and test missing or corrected appointment data. Have operational and privacy stakeholders review the report before release."
      }
    ],
    "relatedPath": "/industries/healthcare",
    "references": []
  },
  {
    "slug": "synchronizing-inventory-across-retail-channels",
    "title": "Synchronizing inventory across retail channels",
    "category": "Industry technology",
    "read": "1 min read",
    "summary": "Inventory synchronization requires a clear distinction between physical stock, available stock, reservations and pending movements.",
    "visual": "integration",
    "sections": [
      {
        "title": "Define stock states",
        "body": "Agree how sales, returns, transfers and reservations affect availability. Identify the authoritative inventory system and decide how delayed updates are represented."
      },
      {
        "title": "Manage concurrency",
        "body": "Apply stable transaction identifiers and atomic stock updates where needed. Define reservation expiry and reconciliation processes. Avoid assuming channel inventory displays always reflect the latest physical count."
      },
      {
        "title": "Example",
        "body": "An online store reserves two items while payment is pending; the warehouse system must account for the reservation so a second customer is not promised the same units."
      },
      {
        "title": "Acceptance checks",
        "body": "Test simultaneous orders, cancelled reservations, returns and delayed warehouse messages. Compare system balances with physical counts and review unresolved differences."
      }
    ],
    "relatedPath": "/industries/retail-commerce",
    "references": []
  },
  {
    "slug": "retail-analytics-beyond-daily-sales-totals",
    "title": "Retail analytics beyond daily sales totals",
    "category": "Industry technology",
    "read": "1 min read",
    "summary": "Retail analytics becomes actionable when it connects sales, returns, stock availability and product economics to decisions.",
    "visual": "integration",
    "sections": [
      {
        "title": "Define measures",
        "body": "Document net sales, gross margin, sell-through and inventory turnover using agreed definitions. Identify returns, discounts, tax and currency treatment. Avoid comparing periods with different coverage without explanation."
      },
      {
        "title": "Link operational context",
        "body": "Combine product, location and time dimensions with inventory and sales facts at compatible grains. Restrict customer-level data to authorized uses."
      },
      {
        "title": "Example",
        "body": "A product with high sales but frequent stockouts may need a replenishment review; a product with high revenue and low margin may require pricing or promotion analysis."
      },
      {
        "title": "Acceptance checks",
        "body": "Reconcile totals to finance records, validate returns and product mapping, and test drill-downs. Ask managers which concrete action each dashboard supports."
      }
    ],
    "relatedPath": "/industries/retail-commerce",
    "references": []
  },
  {
    "slug": "designing-fleet-telemetry-for-unreliable-connectivity",
    "title": "Designing fleet telemetry for unreliable connectivity",
    "category": "Industry technology",
    "read": "1 min read",
    "summary": "Fleet telemetry systems should retain useful events during connectivity interruptions and distinguish stale information from current observations.",
    "visual": "integration",
    "sections": [
      {
        "title": "Plan event collection",
        "body": "Assign device identifiers, timestamps and sequence numbers. Buffer events locally where suitable, transmit when connectivity returns and protect device credentials and location information."
      },
      {
        "title": "Manage freshness",
        "body": "Track last received event and display data age. Handle duplicates and out-of-order messages. Define how offline devices and missing readings affect operational alerts."
      },
      {
        "title": "Example",
        "body": "A vehicle travelling through a low-coverage area may upload location events later. A tracking dashboard should show the last known observation time rather than imply that the location is current."
      },
      {
        "title": "Acceptance checks",
        "body": "Simulate connectivity loss, device restart and delayed uploads. Verify deduplication, storage limits and authorized access to location history."
      }
    ],
    "relatedPath": "/industries/energy-logistics",
    "references": []
  },
  {
    "slug": "supply-chain-exception-management-with-connected-systems",
    "title": "Supply chain exception management with connected systems",
    "category": "Industry technology",
    "read": "1 min read",
    "summary": "Supply chain visibility improves when teams can identify and resolve exceptions across purchasing, warehouse and transport systems.",
    "visual": "integration",
    "sections": [
      {
        "title": "Map milestones",
        "body": "Define order approval, dispatch, arrival, receipt and closure. Agree identifiers and expected timestamps across participating systems, including how partial shipments are represented."
      },
      {
        "title": "Design actionable alerts",
        "body": "Notify the responsible owner when a milestone exceeds an agreed threshold or data is missing. Provide context and allow verified corrections without losing audit history."
      },
      {
        "title": "Example",
        "body": "A shipment is marked dispatched but not received within its expected window. The system can create an exception for logistics staff to verify status with the carrier and warehouse."
      },
      {
        "title": "Acceptance checks",
        "body": "Test partial deliveries, changed estimated arrival dates and duplicate events. Track unresolved exception age and confirm that corrective actions update all relevant systems."
      }
    ],
    "relatedPath": "/industries/energy-logistics",
    "references": []
  },
  {
    "slug": "connecting-manufacturing-operations-and-business-reporting",
    "title": "Connecting manufacturing operations and business reporting",
    "category": "Industry technology",
    "read": "1 min read",
    "summary": "Manufacturing integration should respect operational technology safety boundaries while enabling reliable reporting and planning.",
    "visual": "integration",
    "sections": [
      {
        "title": "Identify boundaries",
        "body": "Map production equipment, supervisory systems, maintenance applications and business systems. Work with qualified operational technology and safety owners before introducing connectivity or configuration changes."
      },
      {
        "title": "Collect data safely",
        "body": "Prefer approved read-only interfaces for reporting where appropriate. Separate network zones, validate telemetry and document units and timestamps. Do not assume business analytics should directly control equipment."
      },
      {
        "title": "Example",
        "body": "A production dashboard may summarize approved machine status and downtime events for planning while leaving equipment control within the established operational system."
      },
      {
        "title": "Acceptance checks",
        "body": "Validate data against production records, test reporting during connectivity loss and confirm that integration does not compromise operational availability or safety controls."
      }
    ],
    "relatedPath": "/industries/manufacturing",
    "references": []
  },
  {
    "slug": "modernizing-public-sector-information-workflows",
    "title": "Modernizing public sector information workflows",
    "category": "Industry technology",
    "read": "1 min read",
    "summary": "Public sector technology projects benefit from accessibility, traceable decisions and continuity of essential services.",
    "visual": "integration",
    "sections": [
      {
        "title": "Understand service obligations",
        "body": "Map the public service, staff responsibilities, user needs, existing records and applicable requirements. Include accessibility, language and connectivity considerations in design decisions."
      },
      {
        "title": "Introduce controlled changes",
        "body": "Digitize defined workflows in stages, preserve audit records and provide assistance for users unable to use a new channel. Assess procurement, privacy and retention requirements with responsible officials."
      },
      {
        "title": "Example",
        "body": "A request-tracking system can record submissions, status changes and authorized decisions while allowing staff to handle alternative submission channels according to agreed procedures."
      },
      {
        "title": "Acceptance checks",
        "body": "Test accessibility, duplicate submissions, service interruptions and authorized access to records. Obtain approval from operational owners before retiring existing processes."
      }
    ],
    "relatedPath": "/industries/enterprise-public-sector",
    "references": []
  }
]
