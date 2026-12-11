# Rollback runbook

1. Identify the affected release and last known-good protected deployment.
2. Review whether the issue has privacy or security impact.
3. Do not restore a release containing known exposed private content or credentials.
4. Use the Vercel dashboard or Git integration to promote the approved previous deployment.
5. Verify the homepage, essential routes, robots policy, assets, HTTPS, and access protection.
6. Record the reason, deployment ID, verification evidence, and follow-up fix.

Rollback does not reverse browser-local preference migrations or copies of exported files.
