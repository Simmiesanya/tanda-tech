import type {Article} from '../article-types.ts'

// Draft editorial content. Review each guide before publication.
export const guides: readonly Article[] = [
  {
    "slug": "rest-api-design-for-business-systems",
    "title": "REST API design for business systems",
    "category": "Systems integration",
    "read": "2 min read",
    "summary": "A reliable REST-style API exposes clear resources, predictable operations and documented error behaviour.",
    "visual": "integration",
    "sections": [
      {
        "title": "Model resources",
        "body": "Use meaningful resource identifiers, standard HTTP methods and consistent response conventions. Define pagination, filtering and request validation before clients depend on the interface."
      },
      {
        "title": "Document security and evolution",
        "body": "Require authentication and resource-level authorization. Version incompatible changes deliberately, publish examples and use machine-readable specifications to support contract testing."
      },
      {
        "title": "Example",
        "body": "An order API can return a stable order identifier, status and timestamps, while exposing a separate operation for cancellation governed by business rules rather than allowing arbitrary status edits."
      },
      {
        "title": "Design errors for clients",
        "body": "Return appropriate HTTP status codes and a consistent error representation that includes a stable error code and human-readable explanation. A validation error should identify the relevant field without echoing credentials or sensitive values. A rate-limit response should help clients decide when to retry. Document which operations can be retried safely and whether idempotency keys are required."
      },
      {
        "title": "A small contract example",
        "body": "For a list of orders, document how clients request the next page, whether the sort order is stable, and how records created during pagination are handled. For an individual order, apply authorization to the resource even when the requesting user has successfully authenticated. For concurrent edits, consider a version field or conditional request so one user's changes do not silently overwrite another's. Keep representative request and response examples with the API contract and run them in automated tests before releases."
      },
      {
        "title": "Acceptance checks",
        "body": "Test invalid inputs, missing authorization, nonexistent resources, pagination and concurrent updates. Ensure errors contain useful messages without exposing internal implementation details."
      }
    ],
    "relatedPath": "/services/systems-integration",
    "references": [
      {
        "title": "OpenAPI Specification",
        "url": "https://spec.openapis.org/oas/latest.html"
      }
    ]
  },
  {
    "slug": "idempotency-in-payment-and-order-integrations",
    "title": "Idempotency in payment and order integrations",
    "category": "Systems integration",
    "read": "2 min read",
    "summary": "Idempotency prevents a repeated request from accidentally creating repeated business effects.",
    "visual": "integration",
    "sections": [
      {
        "title": "Identify repeatable operations",
        "body": "Determine which requests create orders, payments, refunds or other side effects. Agree a unique key for each intended operation and define the period during which it is recognized."
      },
      {
        "title": "Enforce atomically",
        "body": "Persist operation keys and outcomes alongside the business transaction or use an equivalent durable coordination design. Reject conflicting reuse of the same key for different payloads."
      },
      {
        "title": "Example",
        "body": "If a checkout request times out after creating an order, retrying with the same idempotency key should return the existing outcome rather than create a second order."
      },
      {
        "title": "An idempotency record should be durable",
        "body": "Store a key, a representation of the operation's relevant inputs, its processing status and the resulting reference or response. Define what happens when the same key arrives while processing is still in progress. If a provider supports idempotent requests, retain the mapping between your operation key and the provider's reference. Do not use a short-lived in-memory cache as the sole protection for financial side effects."
      },
      {
        "title": "Separate request success from settlement",
        "body": "A service can accept a request while a downstream payment remains pending or fails later. Provide a way to retrieve the current business state, and reconcile it with authorized external records. Avoid treating every timeout as a failed operation that should be recreated. Define key expiry based on the maximum retry and reconciliation period. Test what happens when a client retries after expiry, and document the conditions under which a user should initiate a genuinely new transaction."
      },
      {
        "title": "Acceptance checks",
        "body": "Send duplicate requests concurrently, simulate a lost response and retry after a restart. Verify the final business state and distinguish duplicate operations from genuine new requests."
      }
    ],
    "relatedPath": "/services/systems-integration",
    "references": [
      {
        "title": "OpenAPI Specification",
        "url": "https://spec.openapis.org/oas/latest.html"
      }
    ]
  },
  {
    "slug": "webhooks-versus-scheduled-polling",
    "title": "Webhooks versus scheduled polling",
    "category": "Systems integration",
    "read": "1 min read",
    "summary": "Webhooks notify consumers of events, while polling periodically checks a source. The right design depends on latency, reliability and provider capabilities.",
    "visual": "integration",
    "sections": [
      {
        "title": "Compare delivery models",
        "body": "Webhooks can reduce repeated requests but require a reachable authenticated endpoint and retry handling. Polling is simpler for some sources but can add lag and consume request quotas."
      },
      {
        "title": "Protect delivery",
        "body": "Validate webhook signatures according to provider instructions, handle duplicates and process asynchronously when possible. For polling, maintain durable cursors and respect rate limits."
      },
      {
        "title": "Example",
        "body": "A payment provider may send transaction-status callbacks, while a periodic reconciliation job independently checks unsettled payments to catch missed or delayed notifications."
      },
      {
        "title": "Acceptance checks",
        "body": "Test duplicates, missing notifications, invalid signatures and out-of-order events. Verify reconciliation can recover without making unauthorized or repeated changes."
      }
    ],
    "relatedPath": "/services/systems-integration",
    "references": [
      {
        "title": "OpenAPI Specification",
        "url": "https://spec.openapis.org/oas/latest.html"
      }
    ]
  },
  {
    "slug": "designing-message-queues-for-reliable-workflows",
    "title": "Designing message queues for reliable workflows",
    "category": "Systems integration",
    "read": "1 min read",
    "summary": "Message queues decouple producers and consumers, but require explicit decisions about delivery guarantees, retries and capacity.",
    "visual": "integration",
    "sections": [
      {
        "title": "Define the message",
        "body": "Include a stable identifier, event type, schema version and relevant business reference. Avoid large or sensitive payloads unless protected and necessary. Document ordering requirements."
      },
      {
        "title": "Handle processing failures",
        "body": "Acknowledge only after durable processing, limit retries and route permanent failures to a controlled review queue. Set retention, backpressure and monitoring policies."
      },
      {
        "title": "Example",
        "body": "An order system can enqueue a fulfilment request after recording the order. A downstream outage delays processing without losing the order; duplicate deliveries are handled idempotently."
      },
      {
        "title": "Acceptance checks",
        "body": "Stop a worker, replay messages, create a poison message and verify queue depth alerts. Confirm that recovered consumers produce correct business outcomes."
      }
    ],
    "relatedPath": "/services/systems-integration",
    "references": [
      {
        "title": "Apache Kafka — documentation",
        "url": "https://kafka.apache.org/documentation.html"
      }
    ]
  },
  {
    "slug": "connecting-crm-and-erp-without-losing-ownership",
    "title": "Connecting CRM and ERP without losing ownership",
    "category": "Systems integration",
    "read": "1 min read",
    "summary": "CRM and ERP integration works best when each shared record has a defined system of record and conflict policy.",
    "visual": "integration",
    "sections": [
      {
        "title": "Map responsibilities",
        "body": "List customer, product, price, invoice and order fields and identify authoritative sources. Decide who creates and updates records and whether synchronization is one-way or bidirectional."
      },
      {
        "title": "Define reconciliation",
        "body": "Map identifiers, statuses, required fields and error handling. Use a persistent cross-reference table when systems use different keys. Provide visibility into unmatched records."
      },
      {
        "title": "Example",
        "body": "A CRM opportunity becomes an approved ERP order; invoice status then returns to CRM for sales visibility. Finance-owned invoice totals should not be overwritten by a CRM edit."
      },
      {
        "title": "Acceptance checks",
        "body": "Test duplicate customers, changed billing details, cancelled orders and partial failures. Reconcile source and target counts and amounts at agreed intervals."
      }
    ],
    "relatedPath": "/services/systems-integration",
    "references": []
  },
  {
    "slug": "api-versioning-and-backwards-compatibility",
    "title": "API versioning and backwards compatibility",
    "category": "Systems integration",
    "read": "1 min read",
    "summary": "API changes should preserve existing consumer behaviour where possible and provide explicit transition paths for breaking changes.",
    "visual": "integration",
    "sections": [
      {
        "title": "Classify changes",
        "body": "Adding an optional field is often compatible, but removing a field, changing its meaning or altering validation may break clients. Review actual consumer contracts rather than assuming all changes are safe."
      },
      {
        "title": "Manage migration",
        "body": "Publish deprecation notices and a supported transition period. Use versioned routes, headers or another documented convention consistently. Keep test fixtures for supported versions."
      },
      {
        "title": "Example",
        "body": "Changing a price from a decimal value to an object containing amount and currency requires careful migration. A new version can coexist until clients adopt the new representation."
      },
      {
        "title": "Acceptance checks",
        "body": "Run consumer contract tests against both versions, verify error handling and measure usage before retiring an old version. Provide an escalation path for affected consumers."
      }
    ],
    "relatedPath": "/services/systems-integration",
    "references": [
      {
        "title": "OpenAPI Specification",
        "url": "https://spec.openapis.org/oas/latest.html"
      }
    ]
  },
  {
    "slug": "integration-monitoring-and-reconciliation",
    "title": "Integration monitoring and reconciliation",
    "category": "Systems integration",
    "read": "1 min read",
    "summary": "Successful technical requests do not always prove that records or money reached the correct final business state.",
    "visual": "integration",
    "sections": [
      {
        "title": "Define business checkpoints",
        "body": "Track each process using a stable identifier and record transitions between source, integration layer and destination. Distinguish accepted, processed, rejected and pending outcomes."
      },
      {
        "title": "Build exception handling",
        "body": "Reconcile counts, amounts and identifiers across systems. Provide a review queue for unmatched items, controlled replay procedures and an audit record of manual corrections."
      },
      {
        "title": "Example",
        "body": "An invoice export may return an accepted HTTP response while the accounting application later rejects an invalid tax code. Reconciliation should identify that invoice as unresolved."
      },
      {
        "title": "Acceptance checks",
        "body": "Create a rejected downstream record, missing callback and duplicate message. Confirm operators can identify, correct and safely replay each case."
      }
    ],
    "relatedPath": "/services/systems-integration",
    "references": []
  },
  {
    "slug": "integration-testing-with-realistic-test-data",
    "title": "Integration testing with realistic test data",
    "category": "Systems integration",
    "read": "1 min read",
    "summary": "Integration tests verify behaviour across boundaries where different systems, contracts and failure modes interact.",
    "visual": "integration",
    "sections": [
      {
        "title": "Build representative fixtures",
        "body": "Include normal transactions, optional values, malformed fields, duplicates, changed statuses and rare but important cases. Use synthetic or properly protected data instead of copying live customer records."
      },
      {
        "title": "Exercise boundaries",
        "body": "Use contract tests and a staging environment with controlled external services. Simulate timeouts, quota limits, partial failures and credential expiry."
      },
      {
        "title": "Example",
        "body": "A supplier integration can test successful order delivery, rejection of an unknown product code and delayed acknowledgement without creating actual supplier orders."
      },
      {
        "title": "Acceptance checks",
        "body": "Verify final business state, logs, retry limits and reconciliation records. Keep test cases versioned alongside interface definitions and run critical scenarios before release."
      }
    ],
    "relatedPath": "/services/systems-integration",
    "references": [
      {
        "title": "OpenAPI Specification",
        "url": "https://spec.openapis.org/oas/latest.html"
      }
    ]
  },
  {
    "slug": "modernizing-legacy-integrations-in-stages",
    "title": "Modernizing legacy integrations in stages",
    "category": "Systems integration",
    "read": "1 min read",
    "summary": "Replacing an established integration all at once can introduce avoidable disruption; incremental modernization preserves controlled transition paths.",
    "visual": "integration",
    "sections": [
      {
        "title": "Map the existing flow",
        "body": "Identify file drops, manual spreadsheets, scheduled jobs, database dependencies and undocumented transformations. Interview process owners to discover exceptions hidden in everyday work."
      },
      {
        "title": "Introduce a boundary",
        "body": "Wrap legacy interfaces with a documented adapter, define a stable contract and migrate consumers one at a time. Avoid changing both the source and all consumers simultaneously."
      },
      {
        "title": "Example",
        "body": "A nightly spreadsheet export can first be validated and ingested automatically, then replaced by an API once the receiving process and reconciliation are dependable."
      },
      {
        "title": "Acceptance checks",
        "body": "Compare old and new results during a parallel run, test rollback and obtain business sign-off before retiring the previous path."
      }
    ],
    "relatedPath": "/services/systems-integration",
    "references": []
  },
  {
    "slug": "designing-integration-runbooks-for-operators",
    "title": "Designing integration runbooks for operators",
    "category": "Systems integration",
    "read": "1 min read",
    "summary": "A runbook turns integration failures into repeatable diagnostic and recovery actions for authorized operators.",
    "visual": "integration",
    "sections": [
      {
        "title": "Record operational context",
        "body": "List service owners, dependencies, dashboards, authentication renewal processes and expected data flow. Explain normal behaviour and common exception categories without including secrets."
      },
      {
        "title": "Define safe recovery",
        "body": "Document how to inspect a failed transaction, determine whether it was already applied, retry only when appropriate and escalate uncertain cases. Record change approvals and audit evidence."
      },
      {
        "title": "Example",
        "body": "For a stalled order queue, the runbook can direct operators to check downstream availability, identify message age and verify reconciliation before replaying a specific failed item."
      },
      {
        "title": "Acceptance checks",
        "body": "Ask an operator unfamiliar with the system to follow the runbook in a safe exercise. Update unclear steps and ensure contact details and access instructions remain current."
      }
    ],
    "relatedPath": "/services/systems-integration",
    "references": []
  }
]
