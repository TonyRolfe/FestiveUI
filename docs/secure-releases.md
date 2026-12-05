# Secure release process

1. Require the PR validation, secret scan, and CodeQL checks through a protected `main` ruleset. Require review and disallow force pushes. The Pages deployment runs its own validation after merge.
2. Review dependency audit results and security regression tests. Resolve critical/high findings or record a narrow, time-bounded exception.
3. Run `npm pack --dry-run --workspace <package>` for each publishable package and inspect the file list. Only `dist`, package metadata, and intended documentation should ship.
4. Generate development and runtime CycloneDX SBOMs and retain them with the release evidence.
5. Use an npm trusted publisher connected to the GitHub release workflow. Require a protected release environment and OIDC; do not store a long-lived npm token.
6. Publish with provenance enabled and restricted npm package permissions. Verify registry metadata, provenance attestation, tarball integrity, exports, and declarations after publishing.
7. Create the GitHub release from a reviewed, signed or otherwise protected tag. Never publish from an unreviewed pull request workflow.

The current lockfile uses only the public npm registry plus expected local workspace links, and resolved registry packages carry integrity metadata. The only packages declaring install scripts are the development-only `esbuild` binary verifier and optional macOS `fsevents` dependency; review those scripts again whenever their versions change.

Repository administrators must enable private vulnerability reporting, Dependabot/security alerts, CodeQL (subject to repository eligibility), protected environments, and branch rules. These controls cannot be guaranteed by repository files alone.
