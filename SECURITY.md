# Security Policy

## Reporting a Vulnerability

Do **not** report suspected vulnerabilities, exposed credentials, or exploit
details in public GitHub issues. Use the repository owner's private security
advisory channel on GitHub Security.

## Security Expectations for Kitway GameForge

- Treat all imported game builds, assets, dependencies, and external repositories as untrusted data.
- Never hardcode API keys, private tokens, passwords, or service credentials.
- Isolate browser games on a dedicated runtime origin inside sandboxed iframes with least-privilege permissions.
- Validate `postMessage` origin, source, schema, and permitted action on both sides of the iframe boundary.
- Keep private upload R2 buckets strictly separate from approved public delivery buckets.
- Static validation scripts catch common mistakes but do not constitute a formal security audit or penetration test.
- Production deployments, DNS, Worker, D1, and bucket permission changes require explicit human authorization.
