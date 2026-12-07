# Security policy

## Supported versions

FestiveUI is currently a pre-1.0 project. Security fixes are provided for the latest release on the `main` branch. Older releases may require upgrading to receive a fix.

## Reporting a vulnerability

Do not disclose a suspected vulnerability in a public issue. Use GitHub's **Report a vulnerability** private advisory form for this repository. If that option is unavailable, ask the maintainer through a non-sensitive public issue to enable private vulnerability reporting; do not include exploit details or credentials.

Include the affected version, component, reproduction steps, impact, and any suggested mitigation. Allow maintainers reasonable time to investigate and release a fix before public disclosure. Never include live credentials or personal data in a report.

Maintainers should enable GitHub private vulnerability reporting and repository security alerts. Confirmed issues are assessed by impact and exploitability, fixed on a private branch when appropriate, covered by regression tests, and disclosed after a patched release is available.

## Security design principles

- Configuration that crosses an application trust boundary is runtime-validated; TypeScript types are not a security boundary.
- HTML string helpers encode every dynamic attribute. Illustration identifiers are restricted to the CSS naming grammar expected by the shipped styles.
- Generated theme declarations accept only `--festive-*` properties, known color tokens, and non-resource-loading single CSS values.
- React escapes text and attributes, but applications remain responsible for validating URLs and props passed directly to host elements.
- The project does not require `eval`, dynamic JavaScript generation, telemetry, or runtime network access.
- CI uses least privilege, immutable action references, dependency auditing, secret detection, CodeQL, and retained SBOM artifacts.

## Security updates

Security releases will identify affected versions, impact, mitigations, and upgrade instructions without exposing sensitive reporter information. Maintainers should use protected environments and npm trusted publishing for releases.
