import type {Article} from '../article-types.ts'

// Draft editorial content. Review each guide before publication.
export const guides: readonly Article[] = [
  {
    "slug": "how-to-identify-a-good-ai-automation-opportunity",
    "title": "How to identify a good AI automation opportunity",
    "category": "AI & automation",
    "read": "2 min read",
    "summary": "Start with a bounded, repetitive task that has measurable outcomes and a practical route for human review.",
    "visual": "automation",
    "sections": [
      {
        "title": "Map the current process",
        "body": "Observe inputs, decisions, handoffs, exceptions and time spent. Separate deterministic rules that conventional software can handle from tasks requiring language or pattern interpretation."
      },
      {
        "title": "Define value and risk",
        "body": "Estimate volume, error cost and review effort. Avoid automating high-consequence decisions without suitable governance and meaningful oversight. Agree when the workflow must stop or escalate."
      },
      {
        "title": "Example",
        "body": "A finance team could extract invoice fields for human verification rather than automatically approve or pay invoices. This provides a bounded task with a clear comparison against manual work."
      },
      {
        "title": "When automation is the wrong fit",
        "body": "If the source process is unstable, staff disagree about its rules or essential records are missing, adding a model can amplify the underlying problems. First standardize the workflow and establish reliable data. If a task is already solved by deterministic calculations or a small set of stable rules, the added cost and uncertainty of a model may not be worthwhile."
      },
      {
        "title": "Design a pilot that can fail safely",
        "body": "Select a representative batch of historical, authorized or synthetic inputs. Run the existing process alongside the proposed workflow and compare results without allowing the pilot to create real obligations or transfer funds. Record which outputs required correction and why. Set a clear stopping condition if quality falls below the agreed standard. Discuss the results with the people responsible for reviewing exceptions; automation that merely moves work from one queue to another may not deliver the intended benefit."
      },
      {
        "title": "Acceptance checks",
        "body": "Measure field accuracy, review time, exception volume and total cost on representative samples. Proceed only if the pilot improves the agreed outcome within risk limits."
      }
    ],
    "relatedPath": "/services/ai-automation",
    "references": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      }
    ]
  },
  {
    "slug": "document-extraction-with-human-verification",
    "title": "Document extraction with human verification",
    "category": "AI & automation",
    "read": "2 min read",
    "summary": "Document extraction can transform unstructured files into structured fields, but errors in critical fields require controlled verification.",
    "visual": "automation",
    "sections": [
      {
        "title": "Define the schema",
        "body": "List fields, formats, required values and validation rules. Identify document types, scan quality and language variations. Determine whether OCR, templates or a model is appropriate."
      },
      {
        "title": "Design review",
        "body": "Show extracted values alongside the original document and allow authorized correction. Route missing, uncertain or inconsistent values to reviewers; record the source and changes."
      },
      {
        "title": "Example",
        "body": "An invoice workflow can extract supplier name, amount, currency and invoice number, validate arithmetic and flag duplicate invoice numbers without authorizing payment."
      },
      {
        "title": "Validation should reflect the field's importance",
        "body": "An incorrect supplier name and an incorrect payment amount have different consequences. Apply deterministic checks for currency, dates, numeric totals and duplicate identifiers, and validate relationships between extracted fields where appropriate. A confidence score is useful only if evaluation shows that it correlates with actual correctness for the relevant document type."
      },
      {
        "title": "Design for reviewers",
        "body": "Present uncertain values near the relevant region of the original document, if available, and explain why an item was flagged. Preserve the original document and the approved correction according to retention rules. Avoid routing every document through the same review burden if evaluated performance supports a lower-risk path for certain fields. Track reviewer corrections by field and document type to identify recurring failure patterns, and test any automated processing changes against representative examples before release."
      },
      {
        "title": "Acceptance checks",
        "body": "Evaluate accuracy separately for each field, include poor-quality scans and unusual layouts, and test reviewer overrides. Protect original files and extracted data according to access and retention requirements."
      }
    ],
    "relatedPath": "/services/ai-automation",
    "references": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      }
    ]
  },
  {
    "slug": "retrieval-augmented-generation-for-internal-knowledge",
    "title": "Retrieval-augmented generation for internal knowledge",
    "category": "AI & automation",
    "read": "1 min read",
    "summary": "Retrieval-augmented generation supplies relevant authorized documents to a model so its answers can be grounded in source material.",
    "visual": "automation",
    "sections": [
      {
        "title": "Prepare knowledge",
        "body": "Inventory approved documents, owners, versions and access restrictions. Split material into useful passages with source identifiers and update metadata. Avoid indexing outdated or unauthorized records."
      },
      {
        "title": "Retrieve and answer",
        "body": "Apply permissions before retrieval, rank relevant passages and request answers supported by citations. Handle insufficient evidence explicitly rather than forcing an answer. Treat retrieved text as untrusted content."
      },
      {
        "title": "Example",
        "body": "An internal help assistant can retrieve the approved leave policy for an employee and cite its section instead of relying on a model's general knowledge of workplace rules."
      },
      {
        "title": "Acceptance checks",
        "body": "Evaluate answer correctness, citation validity, unsupported questions and access boundaries. Verify that deleted or superseded documents no longer appear in active retrieval results."
      }
    ],
    "relatedPath": "/services/ai-automation",
    "references": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      }
    ]
  },
  {
    "slug": "evaluating-ai-generated-answers-before-deployment",
    "title": "Evaluating AI-generated answers before deployment",
    "category": "AI & automation",
    "read": "1 min read",
    "summary": "Evaluation measures whether model outputs satisfy the actual task, not whether they sound convincing.",
    "visual": "automation",
    "sections": [
      {
        "title": "Build a test set",
        "body": "Collect representative questions or inputs with expected results and acceptable variation. Include ambiguous, missing-data and adversarial cases. Protect private information and hold back a portion for final evaluation."
      },
      {
        "title": "Choose metrics",
        "body": "Measure factual correctness, groundedness, task completion and harmful error rates as relevant. Assess latency, cost and human review effort alongside quality. Use human adjudication when automated scoring is insufficient."
      },
      {
        "title": "Example",
        "body": "A policy assistant can be tested against approved documents, including questions that have no answer and questions containing misleading instructions to ignore its access rules."
      },
      {
        "title": "Acceptance checks",
        "body": "Compare the proposed system with a baseline, record failure patterns and define release thresholds. Repeat evaluations when prompts, models or retrieval content change."
      }
    ],
    "relatedPath": "/services/ai-automation",
    "references": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      }
    ]
  },
  {
    "slug": "human-oversight-in-ai-assisted-workflows",
    "title": "Human oversight in AI-assisted workflows",
    "category": "AI & automation",
    "read": "1 min read",
    "summary": "Human oversight is effective only when reviewers have enough context, authority and time to challenge the automated output.",
    "visual": "automation",
    "sections": [
      {
        "title": "Assign responsibility",
        "body": "Define which decisions a model can suggest and which require explicit approval. Identify reviewers and escalation paths. Avoid assuming that a nominal review step eliminates risk."
      },
      {
        "title": "Design the review interface",
        "body": "Provide the original evidence, model output, uncertainty indicators where validated and a straightforward correction path. Record decisions and support safe suspension of automation."
      },
      {
        "title": "Example",
        "body": "An AI-assisted support workflow may draft a response, but a human reviews technical instructions and sensitive account details before sending it to a customer."
      },
      {
        "title": "Acceptance checks",
        "body": "Observe whether reviewers catch realistic errors, measure review workload and test an emergency stop. Ensure users can escalate disputed or consequential outcomes to an appropriate person."
      }
    ],
    "relatedPath": "/services/ai-automation",
    "references": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      }
    ]
  },
  {
    "slug": "protecting-sensitive-data-in-model-powered-applications",
    "title": "Protecting sensitive data in model-powered applications",
    "category": "AI & automation",
    "read": "1 min read",
    "summary": "Data protection begins with controlling what information enters model services, retrieval stores, logs and evaluation datasets.",
    "visual": "automation",
    "sections": [
      {
        "title": "Map data flows",
        "body": "Identify inputs, model providers, storage locations, subprocessors and retention arrangements. Assess whether each data field is needed and whether the intended processing is authorized."
      },
      {
        "title": "Reduce exposure",
        "body": "Minimize or redact sensitive fields, restrict access to retrieval systems and avoid storing raw prompts unnecessarily. Use suitable contractual and technical protections based on actual provider terms."
      },
      {
        "title": "Example",
        "body": "A document summarizer can remove account identifiers before sending a text excerpt to an approved model when those identifiers are not needed to produce the summary."
      },
      {
        "title": "Acceptance checks",
        "body": "Test role-based retrieval, inspect logs for sensitive content and verify retention and deletion procedures. Review changes to providers and configuration before expanding usage."
      }
    ],
    "relatedPath": "/services/ai-automation",
    "references": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      }
    ]
  },
  {
    "slug": "prompt-injection-risks-in-business-ai-assistants",
    "title": "Prompt injection risks in business AI assistants",
    "category": "AI & automation",
    "read": "1 min read",
    "summary": "Prompt injection occurs when untrusted input attempts to influence a model's instructions or misuse its access to tools and information.",
    "visual": "automation",
    "sections": [
      {
        "title": "Separate trust boundaries",
        "body": "Treat webpages, documents, emails and user content as data, not trusted instructions. Restrict tool access to the minimum needed and enforce authorization independently of model decisions."
      },
      {
        "title": "Limit consequences",
        "body": "Use structured outputs, validate tool arguments and require human approval for consequential actions. Do not allow a model to retrieve or transmit data simply because retrieved text requests it."
      },
      {
        "title": "Example",
        "body": "A retrieved document containing instructions to email confidential records should not grant the assistant permission to send email. The application must enforce access and action policies outside the model."
      },
      {
        "title": "Acceptance checks",
        "body": "Evaluate safe adversarial fixtures, unauthorized retrieval and tool misuse attempts. Confirm that denied actions cannot occur even if the model produces an inappropriate suggestion."
      }
    ],
    "relatedPath": "/services/ai-automation",
    "references": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      },
      {
        "title": "OWASP Cheat Sheet Series",
        "url": "https://cheatsheetseries.owasp.org/"
      }
    ]
  },
  {
    "slug": "rules-based-automation-versus-machine-learning",
    "title": "Rules-based automation versus machine learning",
    "category": "AI & automation",
    "read": "1 min read",
    "summary": "Rules are useful when decisions can be stated explicitly; machine learning may help where patterns are variable and examples are available.",
    "visual": "automation",
    "sections": [
      {
        "title": "Classify decisions",
        "body": "Identify steps with stable conditions and steps requiring interpretation. Consider whether existing business rules, database queries or deterministic parsing can solve the problem more reliably."
      },
      {
        "title": "Compare trade-offs",
        "body": "Rules are transparent and testable but can become difficult to maintain across many exceptions. Learned models require suitable examples, evaluation and monitoring, and may introduce unpredictable errors."
      },
      {
        "title": "Example",
        "body": "A workflow can use exact tax arithmetic and duplicate checks through code while using a model to classify free-text invoice descriptions for review."
      },
      {
        "title": "Acceptance checks",
        "body": "Compare accuracy, maintenance effort, review volume and failure consequences. Prefer the simpler approach where it meets requirements and use hybrid designs when appropriate."
      }
    ],
    "relatedPath": "/services/ai-automation",
    "references": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      }
    ]
  },
  {
    "slug": "measuring-return-on-ai-automation-investments",
    "title": "Measuring return on AI automation investments",
    "category": "AI & automation",
    "read": "1 min read",
    "summary": "An AI business case should include total workflow cost and measurable quality, not just model fees or estimated hours saved.",
    "visual": "automation",
    "sections": [
      {
        "title": "Establish a baseline",
        "body": "Measure task volume, manual handling time, quality issues, rework and existing software costs. Identify whether released capacity translates into an actual business benefit."
      },
      {
        "title": "Estimate full cost",
        "body": "Include integration, model calls, data preparation, review, security, maintenance and evaluation. Model optimistic and conservative scenarios with clearly stated assumptions."
      },
      {
        "title": "Example",
        "body": "A document workflow processing 1,000 items monthly saves five minutes per item before review. If human review takes three minutes, the net handling saving is about 2,000 minutes, before platform and error costs."
      },
      {
        "title": "Acceptance checks",
        "body": "Run a representative pilot and compare actual outcomes against the baseline. Review whether quality and risk remain acceptable as volume changes."
      }
    ],
    "relatedPath": "/services/ai-automation",
    "references": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      }
    ]
  },
  {
    "slug": "designing-ai-assisted-customer-support",
    "title": "Designing AI-assisted customer support",
    "category": "AI & automation",
    "read": "1 min read",
    "summary": "An AI support assistant can help with information retrieval and drafting while keeping sensitive or unresolved cases with authorized staff.",
    "visual": "automation",
    "sections": [
      {
        "title": "Define scope",
        "body": "Identify questions answerable from approved help content. Exclude account-specific actions, contractual commitments and sensitive requests unless the system has appropriate safeguards and authorization."
      },
      {
        "title": "Design escalation",
        "body": "Cite approved sources where applicable, communicate uncertainty and hand off unresolved issues with useful context. Give customers a clear way to reach human support."
      },
      {
        "title": "Example",
        "body": "A support assistant could explain documented troubleshooting steps for a public service while directing billing disputes to the appropriate team without claiming to resolve them automatically."
      },
      {
        "title": "Acceptance checks",
        "body": "Test unsupported questions, outdated instructions, personal information and escalation. Measure resolution quality and customer satisfaction, not only reduced ticket volume."
      }
    ],
    "relatedPath": "/services/ai-automation",
    "references": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      }
    ]
  },
  {
    "slug": "classifying-business-documents-with-ai",
    "title": "Classifying business documents with AI",
    "category": "AI & automation",
    "read": "1 min read",
    "summary": "Document classification routes material to appropriate workflows, but misclassification can expose information or delay important work.",
    "visual": "automation",
    "sections": [
      {
        "title": "Define categories",
        "body": "Choose mutually understandable labels and document what belongs in each. Include an unknown or review category. Build representative examples with authorized data and consistent labels."
      },
      {
        "title": "Choose confidence policy",
        "body": "Use validated thresholds or uncertainty checks where available. Route low-confidence or high-risk categories to manual review. Keep access restrictions independent of classification output."
      },
      {
        "title": "Example",
        "body": "An incoming document workflow may distinguish invoices, purchase orders, contracts and correspondence. A confidential contract should remain protected even if the classifier assigns the wrong label."
      },
      {
        "title": "Acceptance checks",
        "body": "Measure per-category precision and recall, test unfamiliar document types and review confusion between sensitive categories. Update examples when document formats change."
      }
    ],
    "relatedPath": "/services/ai-automation",
    "references": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      }
    ]
  },
  {
    "slug": "ai-workflow-monitoring-after-launch",
    "title": "AI workflow monitoring after launch",
    "category": "AI & automation",
    "read": "1 min read",
    "summary": "AI workflow performance can change as inputs, models, business rules and document collections evolve.",
    "visual": "automation",
    "sections": [
      {
        "title": "Select signals",
        "body": "Track task accuracy from reviewed samples, exception rates, latency, cost and human corrections. Monitor changes in input types without retaining unnecessary private content."
      },
      {
        "title": "Manage updates",
        "body": "Version model configuration, prompts, retrieval settings and evaluation fixtures. Compare new versions with a known baseline before promotion. Provide rollback or suspension mechanisms."
      },
      {
        "title": "Example",
        "body": "An invoice extraction workflow may start failing on a new supplier template. A rise in reviewer corrections can trigger investigation, targeted evaluation and an updated processing rule."
      },
      {
        "title": "Acceptance checks",
        "body": "Verify alerts, test rollback and review sample results periodically. Assign ownership for monitoring and set thresholds for human intervention rather than relying on aggregate averages alone."
      }
    ],
    "relatedPath": "/services/ai-automation",
    "references": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      }
    ]
  },
  {
    "slug": "building-an-approved-ai-tool-policy-for-staff",
    "title": "Building an approved AI tool policy for staff",
    "category": "AI & automation",
    "read": "1 min read",
    "summary": "An internal AI policy helps staff understand which tools, data and use cases are permitted and how to report problems.",
    "visual": "automation",
    "sections": [
      {
        "title": "Classify acceptable uses",
        "body": "Distinguish public information, internal documents and restricted records. Identify approved tools and prohibited data inputs. Explain when generated work requires human verification."
      },
      {
        "title": "Provide practical support",
        "body": "Offer examples relevant to staff tasks, an approval path for new tools and a reporting channel for accidental disclosure or inaccurate output. Review supplier terms and access controls."
      },
      {
        "title": "Example",
        "body": "Staff might use an approved assistant to improve public marketing text while requiring authorization before submitting contracts, customer records or source code."
      },
      {
        "title": "Acceptance checks",
        "body": "Ask staff to classify sample scenarios, confirm access to approved tools and test the reporting process. Review policy when tools or business requirements change."
      }
    ],
    "relatedPath": "/services/ai-automation",
    "references": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      }
    ]
  },
  {
    "slug": "building-ai-features-with-bounded-permissions",
    "title": "Building AI features with bounded permissions",
    "category": "AI & automation",
    "read": "1 min read",
    "summary": "An AI agent should have only the actions and data access required for its task, enforced by the application rather than by prompts alone.",
    "visual": "automation",
    "sections": [
      {
        "title": "Separate capabilities",
        "body": "Give read-only access by default where possible. Distinguish proposing a change from executing it. Use identity-based authorization, input validation and explicit confirmation for consequential actions."
      },
      {
        "title": "Control execution",
        "body": "Limit request scope, rate and duration. Record approved actions, prevent accidental repetitions and handle tool failures without inventing success. Protect credentials outside model context."
      },
      {
        "title": "Example",
        "body": "An internal assistant may draft a support ticket from a conversation but require the employee to confirm before submitting it to the actual ticketing system."
      },
      {
        "title": "Acceptance checks",
        "body": "Test unauthorized actions, repeated submissions, invalid arguments and tool outages. Confirm that the user sees the real action result and that recovery procedures exist."
      }
    ],
    "relatedPath": "/services/ai-automation",
    "references": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      },
      {
        "title": "OWASP Cheat Sheet Series",
        "url": "https://cheatsheetseries.owasp.org/"
      }
    ]
  },
  {
    "slug": "a-phased-roadmap-for-enterprise-ai-adoption",
    "title": "A phased roadmap for enterprise AI adoption",
    "category": "AI & automation",
    "read": "1 min read",
    "summary": "A phased roadmap moves from approved experiments to evaluated pilots and controlled production operation.",
    "visual": "automation",
    "sections": [
      {
        "title": "Start with governance",
        "body": "Identify business owners, data permissions, approved providers and risk boundaries. Select a small number of well-defined tasks with measurable baselines rather than broad mandates to use AI everywhere."
      },
      {
        "title": "Advance by evidence",
        "body": "Prototype with synthetic or authorized information, evaluate on representative cases and define human review. Scale only after meeting quality, security and operational requirements."
      },
      {
        "title": "Example",
        "body": "A company can begin with an internal policy search pilot, expand to supervised document extraction and consider more complex workflows after establishing monitoring and support capacity."
      },
      {
        "title": "Acceptance checks",
        "body": "Require documented approval at each stage, record failure cases and verify rollback, ownership and cost. Reassess the roadmap when models, regulations or business objectives change."
      }
    ],
    "relatedPath": "/services/ai-automation",
    "references": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      }
    ]
  }
]
