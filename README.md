# RapidAttest

**HIPAA compliance software for small healthcare practices: find the risks, fix them, and keep the evidence.**

Live site: [www.rapidattest.com](https://www.rapidattest.com) (pilot stage, access by invitation)

![RapidAttest landing page](images/landing-page.png)

> This is a public overview. The production repository is private. Read-only access is available to reviewers on request.

## The problem

Every U.S. healthcare practice that handles electronic patient data must assess its security risks, act on them, and be able to show that it did. Small practices rarely have a compliance department. Many rely on spreadsheets, a yearly checklist, or nothing.

## What it does

| Area | What a practice gets |
|---|---|
| Security Risk Analysis | Guided questions, rule-based findings with severity, and a score |
| Risk register | Every finding tracked with an owner, due date, evidence and closure review |
| Privacy Rule checklist | Notices, patients' rights and minimum necessary in one place |
| Vendors | Signed Business Associate Agreements, with in-app alerts before they expire |
| Training | Role-based modules, graded quizzes and certificates |
| Incidents | Four-factor breach assessment and notification deadlines |
| Reports | Audit-ready PDFs that are checked against a recorded fingerprint before release |

## Design principles

1. **Rules decide, AI assists.** Findings, scores and deadlines come from fixed, tested rules. AI is designed only to explain and draft, and a person makes every compliance decision.
2. **Evidence must hold up.** Reports, approved policies and certificates are frozen and carry SHA-256 checksums.
3. **Isolation lives in the database.** Each practice's data is separated by database rules, not only by application code.
4. **Collect less.** The product manages compliance records and is not designed to hold patient records.

## How it is built

```mermaid
flowchart LR
  U[Practice staff] -->|HTTPS, MFA| A[Next.js app on Vercel]
  A -. only text that passes an identifier check .-> C[Claude API: explain and draft]
  A --> D[(PostgreSQL on Supabase, U.S. region)]
  D --> N[Daily deadline alerts]
  A --> P[Stripe: payments]
```

TypeScript, React 19 and Next.js 15 for the app; PostgreSQL for data, access rules and audit history.

## Engineering evidence

As of December 16, 2026:

- 210 automated application tests
- 368 database checks, covering access rules, audit history and deadlines
- Every change runs linting, strict type checks, both test suites and a dependency security audit
- First commit: October 21, 2026

## Code samples

| Sample | Why it matters |
|---|---|
| [`samples/breach-deadlines.sql`](samples/breach-deadlines.sql) | Turns HIPAA breach-notification rules into exact dates, with tests |
| [`samples/baa-status.ts`](samples/baa-status.ts) | Classifies vendor agreements as current, expiring, expired or missing, with [tests](samples/baa-status.test.ts) |

## Status

- **Working today:** the features in the table above, on a pilot environment with sample data only.
- **Switched off on the live site:** AI features, until the required agreement with the AI provider is in place. Payments run in test mode.
- **Not yet:** paying customers or revenue.
- **Next:** pilot practices, then a production environment for real customer data.
- **Later:** privacy impact assessments (PIA/DPIA) and governance for AI agents.

## Who builds it

**Curtis Wallace, founder.** Background in enterprise cybersecurity audit, HIPAA and privacy. Directs the product and compliance design, and builds with AI coding tools.

## Rights

Copyright 2026 RapidAttest. All rights reserved. Shared for review only; see [LICENSE](LICENSE). Nothing here is legal advice, and using the product does not by itself make an organization HIPAA compliant.
