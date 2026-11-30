import type {Article} from '../article-types.ts'

// Draft editorial content. Review each guide before publication.
export const guides: readonly Article[] = [
  {
    "slug": "multifactor-authentication-rollout-for-business-accounts",
    "title": "Multifactor authentication rollout for business accounts",
    "category": "Cybersecurity",
    "read": "2 min read",
    "summary": "Multifactor authentication reduces dependence on passwords, especially for privileged and remote access.",
    "visual": "security",
    "sections": [
      {
        "title": "Identify priorities",
        "body": "Inventory identity providers, administrator accounts, email, remote access and applications that can use stronger authentication. Establish emergency access procedures before enforcing new policies."
      },
      {
        "title": "Roll out safely",
        "body": "Pilot with a small group, provide supported enrolment and recovery methods, and prefer phishing-resistant authentication where feasible. Avoid allowing weak fallback paths to negate stronger controls."
      },
      {
        "title": "Example",
        "body": "A company can enforce hardware-backed authentication for privileged accounts first, then expand to staff accounts after testing device replacement and lost-device recovery."
      },
      {
        "title": "Recovery matters as much as enrolment",
        "body": "A rollout should include a supported recovery process for a lost device, replaced telephone or travelling employee. A helpdesk should authenticate the person making a recovery request independently of details that an attacker might know. Protect emergency accounts through separate controls, restricted access and monitoring. Test emergency access before enforcing policies for all administrators."
      },
      {
        "title": "Common mistakes",
        "body": "Do not focus solely on employees while leaving service accounts, shared accounts and delegated administrators unexamined. Avoid requiring users to approve repeated unexpected prompts. Where phishing-resistant authentication is supported, prioritize it for privileged access. Communicate the expected enrolment experience, reporting method and recovery arrangements to staff so unusual requests are easier to recognize. Document any exceptions with an expiry date and owner rather than leaving permanent exemptions."
      },
      {
        "title": "Acceptance checks",
        "body": "Verify enforcement across browser and mobile sign-in, test recovery using authorized procedures, monitor failed enrolments and review remaining exceptions with owners."
      }
    ],
    "relatedPath": "/services/cybersecurity",
    "references": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      },
      {
        "title": "OWASP Cheat Sheet Series",
        "url": "https://cheatsheetseries.owasp.org/"
      }
    ]
  },
  {
    "slug": "least-privilege-and-access-reviews",
    "title": "Least privilege and access reviews",
    "category": "Cybersecurity",
    "read": "2 min read",
    "summary": "Least privilege limits access to the resources a person or workload actually needs for its assigned role.",
    "visual": "security",
    "sections": [
      {
        "title": "Define roles",
        "body": "Map job tasks to permissions and distinguish routine access from elevated administration. Avoid granting broad access merely because a team member might need it later."
      },
      {
        "title": "Review changes",
        "body": "Use time-limited elevated access where possible. Remove permissions when responsibilities change and revoke accounts promptly after departures. Track workload identities as well as human users."
      },
      {
        "title": "Example",
        "body": "A reporting analyst can read curated sales tables without permission to modify source invoices. Temporary write access for a specific maintenance task should expire automatically or be removed after completion."
      },
      {
        "title": "Plan an access review",
        "body": "Begin with privileged and high-impact roles. Present reviewers with the identity, current permissions, business justification, owner and last recorded use where available. Reviewers must be able to approve, reduce, revoke or request further investigation. Track unresolved decisions and verify that approved revocations actually take effect in the systems involved."
      },
      {
        "title": "Service identities need review too",
        "body": "A background job may have database access long after its original purpose ends. Use separate identities for distinct workloads, prefer narrow scopes and establish rotation and retirement procedures. Avoid embedding a privileged human account in scheduled scripts. When designing emergency access, define controlled exceptions rather than granting all operators permanent administrator rights. A permissions review should examine what an identity can actually do, including inherited roles and group membership, not only its assigned job title."
      },
      {
        "title": "Acceptance checks",
        "body": "Sample access against current job roles, test an unauthorized action in a safe environment and check dormant accounts. Retain evidence of approvals and exceptions."
      }
    ],
    "relatedPath": "/services/cybersecurity",
    "references": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      },
      {
        "title": "OWASP Cheat Sheet Series",
        "url": "https://cheatsheetseries.owasp.org/"
      }
    ]
  },
  {
    "slug": "preparing-for-ransomware-without-relying-on-backups-alone",
    "title": "Preparing for ransomware without relying on backups alone",
    "category": "Cybersecurity",
    "read": "2 min read",
    "summary": "Ransomware readiness combines prevention, detection, response and recovery; backups are only one component.",
    "visual": "security",
    "sections": [
      {
        "title": "Reduce exposure",
        "body": "Patch prioritized internet-facing systems, protect remote access with MFA, restrict administrative privileges and segment systems where practical. Maintain endpoint visibility and educate staff on reporting suspicious activity."
      },
      {
        "title": "Protect recovery",
        "body": "Keep independent, access-controlled backup copies and test restoring them. Document who can isolate affected devices, communicate internally and contact qualified responders."
      },
      {
        "title": "Example",
        "body": "In a tabletop exercise, assume a finance workstation cannot access shared files. Practise reporting, assessing scope, preserving evidence and restoring a clean copy in an isolated environment."
      },
      {
        "title": "Build an incident decision checklist",
        "body": "Identify who may isolate systems, revoke accounts, declare an incident and communicate with staff or customers. Include access to independent contact details and recovery instructions, since normal collaboration tools may be unavailable. Coordinate evidence preservation and response with qualified incident responders. Relevant notification or reporting obligations should be evaluated with appropriate legal or privacy advisers."
      },
      {
        "title": "Exercise the recovery dependency chain",
        "body": "A successful backup job is not proof that operations can recover. Select a critical service and identify the required database, configuration, identity, encryption keys, network connectivity and application dependencies. Restore a known clean copy in a controlled environment and verify a representative business transaction. Measure elapsed time and record blocked steps. If the exercise reveals reliance on the same administrative credentials used in the production environment, assess whether recovery access is sufficiently separated. Update the plan and repeat the test after fixes."
      },
      {
        "title": "Acceptance checks",
        "body": "Measure time to report and contain the exercise, verify restoration of a critical dataset and identify dependencies that would block operations. Avoid assuming recovery will be instant."
      }
    ],
    "relatedPath": "/services/cybersecurity",
    "references": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      }
    ]
  },
  {
    "slug": "designing-a-business-incident-response-plan",
    "title": "Designing a business incident response plan",
    "category": "Cybersecurity",
    "read": "1 min read",
    "summary": "An incident response plan defines who makes decisions and how technical evidence, communications and recovery are coordinated.",
    "visual": "security",
    "sections": [
      {
        "title": "Establish roles",
        "body": "Identify incident leads, system owners, management contacts, legal or privacy advisers and authorized external responders. Define severity criteria and communication channels that do not depend on the affected system."
      },
      {
        "title": "Prepare playbooks",
        "body": "Document reporting, triage, containment, evidence preservation, eradication, recovery and lessons learned. Include escalation decisions for suspected exposure of sensitive information."
      },
      {
        "title": "Example",
        "body": "For a suspected compromised mailbox, responders may need to secure the account, review access logs, preserve relevant evidence and assess whether fraudulent messages were sent."
      },
      {
        "title": "Acceptance checks",
        "body": "Run a tabletop exercise, verify emergency contact details and test access to logs and recovery tools. Update the plan with gaps discovered during the exercise."
      }
    ],
    "relatedPath": "/services/cybersecurity",
    "references": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      }
    ]
  },
  {
    "slug": "vulnerability-management-based-on-business-risk",
    "title": "Vulnerability management based on business risk",
    "category": "Cybersecurity",
    "read": "1 min read",
    "summary": "Prioritize vulnerabilities according to exposure, exploitability, asset importance and the ability to mitigate them.",
    "visual": "security",
    "sections": [
      {
        "title": "Build an inventory",
        "body": "Identify systems, software, ownership and public exposure. Scan only environments you are authorized to assess; reconcile scan results with asset inventories."
      },
      {
        "title": "Choose remediation",
        "body": "Consider vendor advisories, active exploitation reports and compensating controls. Schedule patching with testing and rollback procedures. Assign a due date and owner to accepted exceptions."
      },
      {
        "title": "Example",
        "body": "An exposed remote-access service with a credible exploitation advisory may warrant faster action than an isolated development system with the same numerical severity rating."
      },
      {
        "title": "Acceptance checks",
        "body": "Confirm fixes through rescanning or configuration evidence. Track overdue issues, unsupported software and recurring findings. Do not treat a clean scan as proof of complete security."
      }
    ],
    "relatedPath": "/services/cybersecurity",
    "references": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      }
    ]
  },
  {
    "slug": "understanding-zero-trust-for-enterprise-networks",
    "title": "Understanding zero trust for enterprise networks",
    "category": "Cybersecurity",
    "read": "1 min read",
    "summary": "Zero trust is a security approach that evaluates access explicitly rather than assuming a trusted internal network.",
    "visual": "security",
    "sections": [
      {
        "title": "Map access decisions",
        "body": "Identify users, devices, workloads, data and required communication paths. Authenticate identities, apply least privilege and evaluate context where appropriate."
      },
      {
        "title": "Introduce enforcement gradually",
        "body": "Segment high-value resources, use centralized identity and monitor policy decisions. Design for service availability and legitimate emergency access; avoid deploying controls that cannot be supported."
      },
      {
        "title": "Example",
        "body": "A remote employee accessing a financial application should meet identity and device policy requirements whether connecting from home or from the corporate office."
      },
      {
        "title": "Acceptance checks",
        "body": "Test permitted and denied access paths, expired sessions and device compliance changes. Monitor exception requests and validate that lateral access is restricted as designed."
      }
    ],
    "relatedPath": "/services/cybersecurity",
    "references": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      }
    ]
  },
  {
    "slug": "security-logging-that-helps-incident-responders",
    "title": "Security logging that helps incident responders",
    "category": "Cybersecurity",
    "read": "1 min read",
    "summary": "Useful logs provide enough context to reconstruct important events without unnecessarily collecting sensitive content.",
    "visual": "security",
    "sections": [
      {
        "title": "Choose sources",
        "body": "Prioritize authentication, privileged actions, endpoint alerts, network boundaries and critical application changes. Synchronize time, document log formats and identify owners."
      },
      {
        "title": "Protect the records",
        "body": "Send logs to restricted storage, monitor ingestion gaps and define retention according to operational and legal requirements. Avoid logging credentials, tokens or unnecessary personal data."
      },
      {
        "title": "Example",
        "body": "An investigation into unexpected administrative changes benefits from identity sign-in records, role-change history and application audit events linked by timestamps and identifiers."
      },
      {
        "title": "Acceptance checks",
        "body": "Generate known test events, verify ingestion and correlation, simulate a missing source and test authorized retrieval. Keep alerts tied to response procedures."
      }
    ],
    "relatedPath": "/services/cybersecurity",
    "references": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      }
    ]
  },
  {
    "slug": "network-segmentation-for-growing-organizations",
    "title": "Network segmentation for growing organizations",
    "category": "Cybersecurity",
    "read": "1 min read",
    "summary": "Segmentation limits unnecessary communication between systems and can reduce the impact of a compromised device.",
    "visual": "security",
    "sections": [
      {
        "title": "Understand flows",
        "body": "Map required traffic between users, servers, management systems, guests and operational equipment. Identify dependencies such as identity, name resolution and backup services."
      },
      {
        "title": "Enforce boundaries",
        "body": "Use network policy and firewalls to permit necessary traffic and restrict other paths. Introduce changes in stages, record exceptions and monitor denied connections."
      },
      {
        "title": "Example",
        "body": "Guest wireless devices should not be able to reach finance servers. A separate management segment can restrict administrative access to authorized devices and identities."
      },
      {
        "title": "Acceptance checks",
        "body": "Test approved business transactions and denied connections from each segment. Confirm monitoring and rollback access before changing production firewall rules."
      }
    ],
    "relatedPath": "/services/cybersecurity",
    "references": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      }
    ]
  },
  {
    "slug": "secure-backups-and-restore-testing",
    "title": "Secure backups and restore testing",
    "category": "Cybersecurity",
    "read": "1 min read",
    "summary": "A backup strategy succeeds only when the business can recover usable information within its agreed requirements.",
    "visual": "security",
    "sections": [
      {
        "title": "Set recovery objectives",
        "body": "Determine acceptable data loss and service interruption for each critical system. Identify dependencies, encryption keys and configuration files needed to restore it."
      },
      {
        "title": "Protect copies",
        "body": "Maintain separated backup storage, restricted access and independent recovery credentials. Use immutability or offline copies where suitable, and monitor missed or failed jobs."
      },
      {
        "title": "Example",
        "body": "A payroll application may require database backups, application configuration, encryption keys and integration settings. Restoring only the database will not necessarily restore the service."
      },
      {
        "title": "Acceptance checks",
        "body": "Restore a representative service in an isolated environment, validate data integrity and measure elapsed recovery time. Record failures and repeat the exercise after fixes."
      }
    ],
    "relatedPath": "/services/cybersecurity",
    "references": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      }
    ]
  },
  {
    "slug": "secure-email-and-phishing-awareness",
    "title": "Secure email and phishing awareness",
    "category": "Cybersecurity",
    "read": "1 min read",
    "summary": "Email protection works best when technical controls and practical employee reporting reinforce one another.",
    "visual": "security",
    "sections": [
      {
        "title": "Configure mail security",
        "body": "Use domain authentication with SPF, DKIM and DMARC according to the actual sending providers. Evaluate authentication reports before enforcing restrictive policy to avoid disrupting legitimate mail."
      },
      {
        "title": "Reduce social engineering risk",
        "body": "Train staff to verify unusual payment or account-change requests through a known independent channel. Make reporting suspicious messages simple and non-punitive."
      },
      {
        "title": "Example",
        "body": "An invoice email requests new bank details. Staff should contact the known supplier using an existing number rather than replying to the suspicious message or using the number in it."
      },
      {
        "title": "Acceptance checks",
        "body": "Check authentication results for each legitimate sender, test the reporting workflow and measure response to safe training exercises. Review forwarding and delegated access rules."
      }
    ],
    "relatedPath": "/services/cybersecurity",
    "references": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      }
    ]
  },
  {
    "slug": "managing-secrets-in-applications-and-infrastructure",
    "title": "Managing secrets in applications and infrastructure",
    "category": "Cybersecurity",
    "read": "1 min read",
    "summary": "Secrets such as API keys and database credentials belong in controlled runtime storage, not source code or logs.",
    "visual": "security",
    "sections": [
      {
        "title": "Identify secret locations",
        "body": "Inventory deployment configuration, CI credentials, application environment variables and service accounts. Use separate credentials for development and production with narrowly scoped permissions."
      },
      {
        "title": "Rotate and protect",
        "body": "Use a secrets manager or platform-supported protected variables. Prefer short-lived workload credentials when available. Establish rotation and revocation procedures and redact secrets from output."
      },
      {
        "title": "Example",
        "body": "A website contact API should read an email-provider key only on the server. It should never place the key in browser JavaScript, a public environment variable or a committed configuration file."
      },
      {
        "title": "Acceptance checks",
        "body": "Scan repository history and deployment output, rotate a test key and verify dependent applications recover. Revoke exposed credentials rather than merely deleting the file."
      }
    ],
    "relatedPath": "/services/cybersecurity",
    "references": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      },
      {
        "title": "OWASP Cheat Sheet Series",
        "url": "https://cheatsheetseries.owasp.org/"
      }
    ]
  },
  {
    "slug": "endpoint-security-for-hybrid-teams",
    "title": "Endpoint security for hybrid teams",
    "category": "Cybersecurity",
    "read": "1 min read",
    "summary": "Hybrid teams need consistent device controls wherever employees connect from.",
    "visual": "security",
    "sections": [
      {
        "title": "Establish baseline",
        "body": "Inventory managed devices, supported operating systems and ownership. Require appropriate disk encryption, screen locking, patching and endpoint protection for devices handling business information."
      },
      {
        "title": "Handle remote support",
        "body": "Use authenticated management tools, restrict administrator rights and define lost-device response. Separate personal and business data where policies permit personal devices."
      },
      {
        "title": "Example",
        "body": "A lost laptop containing work documents should trigger a documented process to assess encryption, revoke sessions, disable access and evaluate whether further response is necessary."
      },
      {
        "title": "Acceptance checks",
        "body": "Measure device enrolment and patch coverage, test access from a noncompliant device and rehearse a lost-device report without deleting a real employee's files."
      }
    ],
    "relatedPath": "/services/cybersecurity",
    "references": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      }
    ]
  },
  {
    "slug": "security-considerations-when-selecting-a-saas-vendor",
    "title": "Security considerations when selecting a SaaS vendor",
    "category": "Cybersecurity",
    "read": "1 min read",
    "summary": "Assessing a SaaS provider means understanding data handling, identity controls, operational resilience and exit arrangements.",
    "visual": "security",
    "sections": [
      {
        "title": "Review scope",
        "body": "Determine which information will be uploaded, where it may be processed, who can access it and how integrations authenticate. Request relevant security documentation and contractual commitments."
      },
      {
        "title": "Evaluate controls",
        "body": "Check support for MFA, access reviews, audit logs, retention settings, incident notifications and export capabilities. Assess subcontractors and dependencies where applicable."
      },
      {
        "title": "Example",
        "body": "A document management vendor may provide strong login security but lack suitable export and deletion controls. That gap could be significant if the business handles sensitive contracts."
      },
      {
        "title": "Acceptance checks",
        "body": "Test administrator permissions, audit exports and a controlled data export before committing. Document residual risk and ownership rather than relying solely on certification logos."
      }
    ],
    "relatedPath": "/services/cybersecurity",
    "references": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      }
    ]
  },
  {
    "slug": "building-a-secure-web-application-release-checklist",
    "title": "Building a secure web application release checklist",
    "category": "Cybersecurity",
    "read": "1 min read",
    "summary": "Security release gates should focus on risks in the application and its deployment environment.",
    "visual": "security",
    "sections": [
      {
        "title": "Review implementation",
        "body": "Check authentication, authorization, input validation, dependency hygiene and secret handling. Treat access checks as server-side requirements; hiding a button does not enforce permission."
      },
      {
        "title": "Review deployment",
        "body": "Require HTTPS, appropriate security headers, protected administrative interfaces, restricted database access and error messages that do not expose internals. Define logging and rollback procedures."
      },
      {
        "title": "Example",
        "body": "Before publishing an enquiry form, verify server-side validation, request size limits, spam controls and that email-provider errors do not produce false success messages."
      },
      {
        "title": "Acceptance checks",
        "body": "Test permitted and prohibited actions using test accounts, review dependency alerts and verify safe handling of malformed requests. Resolve material findings before release."
      }
    ],
    "relatedPath": "/services/cybersecurity",
    "references": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      },
      {
        "title": "OWASP Cheat Sheet Series",
        "url": "https://cheatsheetseries.owasp.org/"
      }
    ]
  },
  {
    "slug": "security-awareness-for-business-leaders",
    "title": "Security awareness for business leaders",
    "category": "Cybersecurity",
    "read": "1 min read",
    "summary": "Leadership decisions about risk, budget and accountability can determine whether technical security controls are effective.",
    "visual": "security",
    "sections": [
      {
        "title": "Assign accountability",
        "body": "Name owners for critical information and systems, agree escalation routes and define who can accept unresolved security risks. Provide funding for maintenance and recovery exercises, not only new tools."
      },
      {
        "title": "Ask useful questions",
        "body": "Review overdue high-risk remediation, privileged access, backup restore evidence and incident readiness. Track whether controls cover the actual estate rather than relying on broad percentages without denominators."
      },
      {
        "title": "Example",
        "body": "A monthly review can include one recent recovery exercise, a prioritized vulnerability backlog and decisions on unsupported systems, each with a responsible owner and target date."
      },
      {
        "title": "Acceptance checks",
        "body": "Confirm decisions are documented, follow up exceptions and test escalation arrangements. Make security performance part of normal operational governance."
      }
    ],
    "relatedPath": "/services/cybersecurity",
    "references": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      }
    ]
  }
]
