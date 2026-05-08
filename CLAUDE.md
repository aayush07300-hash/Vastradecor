# Security-First Vibe Coding Rules

| # | Issue | What it covers |
| --- | --- | --- |
| 1 | Exposed Secrets | `.env` only, `.gitignore`, no keys in frontend |
| 2 | Rate Limiting | Per-endpoint limits, 429 responses, recommended libs |
| 3 | Input Validation | Zod schemas, server-side only, parameterized queries |
| 4 | Auth & Authorization | No plain-text passwords, JWT best practices, role checks |
| 5 | SQL Injection | ORM-first, never string concat queries |
| 6 | CORS | No wildcard `*` in production |
| 7 | HTTP Security Headers | CSP, HSTS, clickjacking prevention |
| 8 | File Upload Safety | MIME validation, size limits, UUID renaming |
| 9 | Error Handling | No stack traces to client, structured logging |
| 10 | Dependency Security | `npm audit`, pinned versions |
| 11 | XSS Prevention | No `dangerouslySetInnerHTML`, no `eval()` |
| 12 | Deploy Checklist | Pre-deploy gate before every ship |

Every app generated in this project must follow these rules, no exceptions.
