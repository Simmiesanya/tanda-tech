import type {Article} from '../article-types.ts'

// Draft editorial content. Review each guide before publication.
export const guides: readonly Article[] = [
  {
    "slug": "data-warehouse-or-data-lake-choosing-the-right-storage-architecture",
    "title": "Data warehouse or data lake: choosing the right storage architecture",
    "category": "Data engineering",
    "read": "2 min read",
    "summary": "A warehouse serves curated reporting; a lake retains diverse raw data. Choose according to access patterns, governance and the cost of maintaining both.",
    "visual": "data",
    "sections": [
      {
        "title": "Define the workload",
        "body": "List the consumers, their queries, required freshness and expected volume. A finance report needs reconciled definitions, while an exploratory research team may need raw files with variable schemas."
      },
      {
        "title": "Compare designs",
        "body": "A warehouse applies governed models and predictable SQL interfaces. A lake can retain original files cheaply but needs cataloguing, access controls and processing. A lakehouse combines aspects of both; it does not remove the need for modelling."
      },
      {
        "title": "Example",
        "body": "A distributor could land daily sales files in object storage, transform validated transactions into a warehouse and give finance access only to curated tables. The original files remain available for controlled reprocessing."
      },
      {
        "title": "Choosing where to store curated data",
        "body": "A warehouse is a sensible starting point when most users need stable SQL reporting and the organization has a limited engineering team. Object storage becomes more attractive when the business must preserve large volumes of original files, images or event streams. A combined design requires a strategy for ensuring that the curated and raw layers do not become two conflicting sources of business truth."
      },
      {
        "title": "Questions to settle before procurement",
        "body": "Estimate data volume and growth, query concurrency, ingestion frequency, the number of sensitive datasets and the cost of operational support. Compare a representative query on each candidate architecture, including the cost of processing and data transfer. Ask who can approve new datasets and how a corrected source record propagates to published reports. A simple system that consistently answers the business question is better than a sophisticated architecture that nobody owns."
      },
      {
        "title": "Acceptance checks",
        "body": "Verify totals against source invoices, test permission boundaries and measure query cost and latency. Avoid introducing a second platform until a concrete workload justifies the extra operational burden."
      }
    ],
    "relatedPath": "/services/data-engineering",
    "references": [
      {
        "title": "PostgreSQL — SQL documentation",
        "url": "https://www.postgresql.org/docs/current/sql.html"
      }
    ]
  },
  {
    "slug": "batch-versus-streaming-pipelines",
    "title": "Batch versus streaming pipelines",
    "category": "Data engineering",
    "read": "2 min read",
    "summary": "Choose batch processing for scheduled outcomes and streaming when a business action genuinely needs low latency.",
    "visual": "data",
    "sections": [
      {
        "title": "Start with freshness",
        "body": "Ask how long the business can wait for data before an action loses value. Daily payroll reconciliation is different from a payment status update that a customer is waiting for."
      },
      {
        "title": "Design for time",
        "body": "Batch jobs process bounded inputs on a schedule. Streaming systems handle ongoing events and must account for event time, late arrivals, duplicates and changing schemas. Both require recovery and replay."
      },
      {
        "title": "Example",
        "body": "A retailer may update inventory dashboards every fifteen minutes while sending individual stock reservation events immediately. Keep the streaming flow narrow and use batch reconciliation for financial totals."
      },
      {
        "title": "Choose latency by the decision being made",
        "body": "When a weekly management report uses historical aggregates, real-time delivery may add cost without changing a decision. When a customer awaits confirmation of a stock reservation, an event-driven flow can reduce delay. Some workloads need intermediate freshness, making frequent small batches an attractive compromise. Determine the acceptable data age and how the application behaves when that target is missed."
      },
      {
        "title": "Operational differences",
        "body": "Batch systems can often reprocess a bounded date range and compare output against a previous run. Streaming systems need durable offsets, retention periods, replay semantics and monitoring of consumer lag. Both need explicit handling of schema changes and sensitive information. A mixed architecture should specify which path provides the authoritative financial record and how real-time summaries are corrected when late events arrive. Do not assume exactly-once delivery from a messaging system guarantees exactly-once effects in an external database."
      },
      {
        "title": "Acceptance checks",
        "body": "Measure source-to-consumer lag, recovery after a worker outage, duplicate handling and the cost of idle capacity. Compare the same business scenario in both designs before committing to greater complexity."
      }
    ],
    "relatedPath": "/services/data-engineering",
    "references": [
      {
        "title": "Apache Kafka — documentation",
        "url": "https://kafka.apache.org/documentation.html"
      }
    ]
  },
  {
    "slug": "designing-incremental-data-loads",
    "title": "Designing incremental data loads",
    "category": "Data engineering",
    "read": "2 min read",
    "summary": "Incremental ingestion reduces unnecessary processing, provided updates, deletions and failed runs are handled deliberately.",
    "visual": "data",
    "sections": [
      {
        "title": "Choose a checkpoint",
        "body": "Use a durable change sequence when the source offers one. A last-modified timestamp alone can miss updates when clocks disagree or several records share a value. Include a stable tie-breaker and overlap where appropriate."
      },
      {
        "title": "Handle source changes",
        "body": "Capture deletions as explicit events or use periodic reconciliation. Upsert by a stable business key; advance the checkpoint only after the destination transaction succeeds."
      },
      {
        "title": "Example",
        "body": "For a daily order import, persist the last committed change sequence with the load audit record. If the destination fails halfway through, replay the same interval rather than skipping to the newest record."
      },
      {
        "title": "Handle data corrections explicitly",
        "body": "An incremental process needs a policy for records updated long after their original creation. Depending on the source, capture change events, compare periodic snapshots or use a controlled reprocessing window. A high-water mark based solely on the latest creation date will not detect later changes to existing records. Deletions also need an explicit strategy, especially when reporting results depend on active versus inactive records."
      },
      {
        "title": "Record each run for troubleshooting",
        "body": "Maintain an audit record containing the source interval, run identifier, counts read and written, quality failures and checkpoint committed. When a load is retried, preserve the relationship between attempts. A reconciliation process should compare critical counts and aggregates against the source and identify differences that require attention. Define who can replay historical periods, what happens to downstream models during reprocessing and how consumers are notified if a previously published report is corrected."
      },
      {
        "title": "Acceptance checks",
        "body": "Test duplicate input, interrupted loads, a corrected historical order and a source deletion. Compare the incremental result against a full snapshot for a bounded sample."
      }
    ],
    "relatedPath": "/services/data-engineering",
    "references": [
      {
        "title": "PostgreSQL — SQL documentation",
        "url": "https://www.postgresql.org/docs/current/sql.html"
      }
    ]
  },
  {
    "slug": "data-quality-rules-that-catch-business-errors",
    "title": "Data quality rules that catch business errors",
    "category": "Data engineering",
    "read": "1 min read",
    "summary": "Effective data quality checks reflect business semantics rather than merely checking whether fields are present.",
    "visual": "data",
    "sections": [
      {
        "title": "Define critical rules",
        "body": "Classify checks by completeness, validity, uniqueness, consistency and timeliness. Agree which rule failures block a report and which require a warning, and assign a responsible owner."
      },
      {
        "title": "Make exceptions actionable",
        "body": "Capture failing record keys, rule versions and run identifiers in a restricted exception table. Avoid copying sensitive source fields into logs. Show affected report periods and owners."
      },
      {
        "title": "Example",
        "body": "A sales model should reject unknown currency codes, flag negative quantities without a returns indicator and reconcile daily net sales against ledger totals within an agreed tolerance."
      },
      {
        "title": "Acceptance checks",
        "body": "Seed synthetic invalid records to confirm detection. Track the age of unresolved exceptions and verify corrections on reprocessing. Revisit rules whenever upstream definitions change."
      }
    ],
    "relatedPath": "/services/data-engineering",
    "references": [
      {
        "title": "PostgreSQL — SQL documentation",
        "url": "https://www.postgresql.org/docs/current/sql.html"
      }
    ]
  },
  {
    "slug": "dimensional-modelling-for-reliable-reporting",
    "title": "Dimensional modelling for reliable reporting",
    "category": "Data engineering",
    "read": "1 min read",
    "summary": "Facts record measurable events; dimensions describe the context needed to aggregate them consistently.",
    "visual": "data",
    "sections": [
      {
        "title": "Declare the grain",
        "body": "Write one sentence defining what a row represents before selecting keys or measures. Mixing invoice lines and invoice totals at one grain can double count revenue."
      },
      {
        "title": "Choose dimensions",
        "body": "Create consistent date, customer, product and location dimensions as required. Decide which changes should overwrite attributes and which require historical versions. Document unknown members and surrogate keys."
      },
      {
        "title": "Example",
        "body": "A sales fact at invoice-line grain contains quantity and line amount. A product dimension describes category; changing category can preserve historical reporting through effective-dated dimension versions."
      },
      {
        "title": "Acceptance checks",
        "body": "Reconcile aggregate totals with the source, test joins for fan-out and verify how historical category changes appear. Define additive and non-additive measures explicitly."
      }
    ],
    "relatedPath": "/services/data-engineering",
    "references": [
      {
        "title": "PostgreSQL — SQL documentation",
        "url": "https://www.postgresql.org/docs/current/sql.html"
      }
    ]
  },
  {
    "slug": "data-contracts-between-producers-and-consumers",
    "title": "Data contracts between producers and consumers",
    "category": "Data engineering",
    "read": "1 min read",
    "summary": "A data contract makes expectations about schema, delivery, meaning and change management explicit.",
    "visual": "data",
    "sections": [
      {
        "title": "Agree semantics",
        "body": "Specify identifiers, units, time zones, required fields, acceptable null values, delivery timing and ownership. A numeric field named amount is insufficient without currency and tax treatment."
      },
      {
        "title": "Manage change",
        "body": "Use a versioned schema and representative examples. Add compatibility tests before deployment. Notify consumers of breaking changes and maintain a transition period where needed."
      },
      {
        "title": "Example",
        "body": "An order producer changes a status field from a string to an object. Consumers should validate both versions during migration or receive a new versioned feed rather than silently dropping records."
      },
      {
        "title": "Acceptance checks",
        "body": "Reject invalid fixtures, measure freshness, verify consumer notification and demonstrate a rollback. Store the contract alongside producer code so reviewers can see changes."
      }
    ],
    "relatedPath": "/services/data-engineering",
    "references": [
      {
        "title": "OpenAPI Specification",
        "url": "https://spec.openapis.org/oas/latest.html"
      }
    ]
  },
  {
    "slug": "building-data-lineage-people-can-use",
    "title": "Building data lineage people can use",
    "category": "Data engineering",
    "read": "1 min read",
    "summary": "Lineage helps teams determine where a value came from and which reports depend on it.",
    "visual": "data",
    "sections": [
      {
        "title": "Capture meaningful links",
        "body": "Track sources, transformations, datasets, report dependencies and owners. Column-level lineage is valuable for critical measures but can be costly to maintain across every exploratory notebook."
      },
      {
        "title": "Use it in operations",
        "body": "Connect lineage with deployment history and quality alerts. When a source fails, show affected reports and responsible teams rather than sending an unexplained pipeline alarm."
      },
      {
        "title": "Example",
        "body": "A gross margin report depends on invoice lines, product costs and currency rates. Lineage identifies which upstream rate table caused a discrepancy and which downstream dashboards require a warning."
      },
      {
        "title": "Acceptance checks",
        "body": "Trace a selected measure to source fields, simulate a broken input and verify affected consumers are identified. Confirm that permissions prevent sensitive lineage details from being exposed publicly."
      }
    ],
    "relatedPath": "/services/data-engineering",
    "references": []
  },
  {
    "slug": "orchestrating-dependable-data-workflows",
    "title": "Orchestrating dependable data workflows",
    "category": "Data engineering",
    "read": "1 min read",
    "summary": "An orchestrator coordinates dependencies, schedules and retries; transformations should remain independently testable.",
    "visual": "data",
    "sections": [
      {
        "title": "Model dependencies",
        "body": "Separate ingestion, validation, transformation and publication into tasks with explicit inputs and outputs. Avoid relying on fixed sleep periods or assuming another job always finishes on time."
      },
      {
        "title": "Design reruns",
        "body": "Make tasks idempotent where possible. Persist run state, distinguish retryable network failures from bad data and limit concurrent runs that write to the same partition."
      },
      {
        "title": "Example",
        "body": "A reporting workflow waits for daily sales and exchange-rate inputs, validates both, builds the reporting model, reconciles totals and publishes only after successful checks."
      },
      {
        "title": "Acceptance checks",
        "body": "Interrupt a middle task, rerun a past partition, delay an upstream input and verify that a failed quality gate prevents publication. Define alert ownership and runbook steps."
      }
    ],
    "relatedPath": "/services/data-engineering",
    "references": [
      {
        "title": "Apache Airflow — core concepts",
        "url": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/"
      }
    ]
  },
  {
    "slug": "data-warehouse-cost-and-performance-tuning",
    "title": "Data warehouse cost and performance tuning",
    "category": "Data engineering",
    "read": "1 min read",
    "summary": "Improve query efficiency before increasing compute capacity, and track cost against actual reporting needs.",
    "visual": "data",
    "sections": [
      {
        "title": "Observe workloads",
        "body": "Identify expensive queries, frequently scanned tables, concurrency peaks and repeated calculations. Use execution plans and platform metrics rather than assumptions about which dashboard is slow."
      },
      {
        "title": "Optimize selectively",
        "body": "Partition by a field commonly used in filters where appropriate, reduce unused columns, precompute repeated aggregations and use suitable indexes or clustering supported by the engine."
      },
      {
        "title": "Example",
        "body": "A dashboard that recalculates two years of sales for every view can use a daily summary table with a documented refresh process while retaining detailed records for drill-down."
      },
      {
        "title": "Acceptance checks",
        "body": "Compare query latency and scanned data before and after changes, including write overhead. Validate results against the original query and record cost per reporting workload."
      }
    ],
    "relatedPath": "/services/data-engineering",
    "references": [
      {
        "title": "PostgreSQL — SQL documentation",
        "url": "https://www.postgresql.org/docs/current/sql.html"
      }
    ]
  },
  {
    "slug": "designing-a-trustworthy-kpi-dashboard",
    "title": "Designing a trustworthy KPI dashboard",
    "category": "Data engineering",
    "read": "1 min read",
    "summary": "A useful dashboard starts with an agreed decision, not a collection of attractive charts.",
    "visual": "data",
    "sections": [
      {
        "title": "Define the question",
        "body": "Identify the action a manager should take when a metric changes. Write a business definition, numerator, denominator, time window, data owner and refresh target for each KPI."
      },
      {
        "title": "Show context",
        "body": "Include units, comparison period, freshness status and relevant breakdowns. Show missing data explicitly; avoid presenting an incomplete period as a real decline."
      },
      {
        "title": "Example",
        "body": "An operations team tracking delivery performance can define on-time rate as completed deliveries arriving by the committed time, excluding cancelled orders according to an agreed rule. Late data should be flagged."
      },
      {
        "title": "Acceptance checks",
        "body": "Ask users to reproduce a KPI from a source sample and describe what they would do when it moves. Test filters, access controls and stale-data handling."
      }
    ],
    "relatedPath": "/services/data-engineering",
    "references": []
  },
  {
    "slug": "safe-database-migration-planning",
    "title": "Safe database migration planning",
    "category": "Data engineering",
    "read": "1 min read",
    "summary": "A database migration needs a validated data transfer and a controlled application cutover, not just a copied schema.",
    "visual": "data",
    "sections": [
      {
        "title": "Assess compatibility",
        "body": "Inventory extensions, collations, data types, constraints, triggers, jobs and dependent applications. Identify differences in transaction semantics and performance before choosing a migration tool."
      },
      {
        "title": "Plan synchronization",
        "body": "Take a consistent baseline copy and capture changes if downtime must be limited. Define write freeze, final reconciliation and rollback conditions. Preserve source backups until acceptance."
      },
      {
        "title": "Example",
        "body": "An application moving from an older relational database can rehearse transfer in staging, compare row counts and financial aggregates, then redirect connections during a scheduled maintenance window."
      },
      {
        "title": "Acceptance checks",
        "body": "Verify referential integrity, representative queries, application transactions and recovery from an interrupted transfer. A matching row count alone does not prove equivalent data."
      }
    ],
    "relatedPath": "/services/data-engineering",
    "references": [
      {
        "title": "PostgreSQL — SQL documentation",
        "url": "https://www.postgresql.org/docs/current/sql.html"
      }
    ]
  },
  {
    "slug": "managing-master-data-across-business-systems",
    "title": "Managing master data across business systems",
    "category": "Data engineering",
    "read": "1 min read",
    "summary": "Master data management resolves inconsistent identities and attributes across operational systems.",
    "visual": "data",
    "sections": [
      {
        "title": "Identify authoritative fields",
        "body": "The CRM may own customer contact information while finance owns billing terms. Define an owner for each field and how conflicts are resolved rather than choosing a single system for everything."
      },
      {
        "title": "Match carefully",
        "body": "Use stable identifiers where available. Apply deterministic rules before fuzzy matching, and send ambiguous candidates to a review queue. Maintain links to original source identifiers."
      },
      {
        "title": "Example",
        "body": "Two customer records sharing a telephone number may represent family members. Automatically merging them can expose private information or misattribute invoices; require additional evidence and approval."
      },
      {
        "title": "Acceptance checks",
        "body": "Measure duplicate rates, review false merges and test reversal of a mistaken match. Establish procedures for creation, update, deactivation and audit history."
      }
    ],
    "relatedPath": "/services/data-engineering",
    "references": []
  },
  {
    "slug": "retention-and-deletion-in-analytics-platforms",
    "title": "Retention and deletion in analytics platforms",
    "category": "Data engineering",
    "read": "1 min read",
    "summary": "Retention policies should apply across raw data, curated tables, caches, exports and recovery copies.",
    "visual": "data",
    "sections": [
      {
        "title": "Classify data",
        "body": "Map personal, confidential and operational information to a documented purpose and retention rule. Involve privacy and legal owners when deciding obligations and exceptions such as holds."
      },
      {
        "title": "Implement controls",
        "body": "Use lifecycle rules where supported, restrict exports and track derived copies. Define deletion workflows for record-level requests and document how backup expiry or restoration handles prior deletions."
      },
      {
        "title": "Example",
        "body": "When a marketing dataset no longer needs identifiable contact fields, a team can remove those fields from reporting models and restrict raw data until its approved retention period expires."
      },
      {
        "title": "Acceptance checks",
        "body": "Trace a test record across layers, validate deletion or anonymization and verify that a restored backup does not silently reintroduce removed information into active use."
      }
    ],
    "relatedPath": "/services/data-engineering",
    "references": []
  },
  {
    "slug": "handling-late-and-duplicate-events",
    "title": "Handling late and duplicate events",
    "category": "Data engineering",
    "read": "1 min read",
    "summary": "Distributed event pipelines must distinguish when an event occurred from when it arrived and whether it has already been applied.",
    "visual": "data",
    "sections": [
      {
        "title": "Identify events",
        "body": "Require stable event identifiers, source timestamps and business keys. Track processing timestamps independently. Use deduplication windows aligned with how long retries and delayed delivery can occur."
      },
      {
        "title": "Manage corrections",
        "body": "Define how late events affect aggregates and whether closed reporting periods can be restated. Store an audit trail for corrections rather than replacing results without explanation."
      },
      {
        "title": "Example",
        "body": "A delivery event received the next morning belongs to the previous day by event time. A daily report may be revised until its agreed closure point, with subsequent corrections handled explicitly."
      },
      {
        "title": "Acceptance checks",
        "body": "Replay identical events, send them out of order, introduce a delayed event after closure and confirm expected results and correction notifications."
      }
    ],
    "relatedPath": "/services/data-engineering",
    "references": [
      {
        "title": "Apache Kafka — documentation",
        "url": "https://kafka.apache.org/documentation.html"
      }
    ]
  },
  {
    "slug": "a-data-governance-starter-plan-for-small-teams",
    "title": "A data governance starter plan for small teams",
    "category": "Data engineering",
    "read": "1 min read",
    "summary": "Small teams can establish useful governance without purchasing a large catalogue or committee structure.",
    "visual": "data",
    "sections": [
      {
        "title": "Start with critical datasets",
        "body": "Choose a few high-impact datasets and record the owner, purpose, source, refresh schedule, sensitive fields and authorized users. Agree business definitions with the people who use reports."
      },
      {
        "title": "Add lightweight controls",
        "body": "Use version control for transformations, access approval for sensitive tables and a simple issue register for quality failures. Review access when employees change roles."
      },
      {
        "title": "Example",
        "body": "A growing service business might first govern billing and customer records, assign finance and operations owners, and document the definition of recurring revenue before expanding to marketing data."
      },
      {
        "title": "Acceptance checks",
        "body": "Review the inventory monthly, trace one reported measure to its source and confirm that access can be revoked. Scale governance when complexity or risk justifies it."
      }
    ],
    "relatedPath": "/services/data-engineering",
    "references": []
  }
]
