# FestiveUI — Agent Development Instructions

## 1. Project Overview

FestiveUI is an open-source holiday CSS framework for React applications.

- Repository: tonyrolfe/FestiveUI
- License: MIT
- Package manager: npm
- Architecture: npm workspaces monorepo
- Primary branch: main

### Published Packages

- @festive-ui/core
- @festive-ui/themes
- @festive-ui/icons
- @festive-ui/animations
- @festive-ui/css-art
- @festive-ui/react

All six packages use synchronized versioning through Changesets.

## 2. Mandatory Git Workflow

All development must follow this workflow:

1. Inspect the working tree for existing changes.
2. Synchronize the local main branch with the remote repository without overwriting user changes.
3. Create a descriptive working branch from main.
4. Implement the requested changes.
5. Execute applicable validation checks.
6. Prepare release metadata when applicable.
7. Commit changes using Conventional Commits.
8. Push the working branch.
9. Submit a pull request targeting main.

### Branch Naming

- feat/ — New functionality
- fix/ — Bug fixes
- security/ — Security improvements
- docs/ — Documentation
- refactor/ — Code restructuring
- test/ — Test improvements
- ci/ — CI/CD changes
- chore/ — Repository maintenance

### Restrictions

- Never commit directly to main.
- Never force-push main.
- Never merge your own pull request unless explicitly approved by repo owner..
- Never bypass branch protection.
- Never discard existing user changes without authorization.
- Never include unrelated changes in a pull request.

## 3. Coding Standards

- Use TypeScript for React components and application logic.
- Prefer native CSS for styling, decorations, and animations.
- Namespace CSS classes and custom properties.
- Avoid unnecessary global CSS resets.
- Maintain compatibility with existing application styling.
- Avoid unnecessary third-party dependencies.
- Preserve tree-shakable package exports.
- Maintain backward compatibility unless a breaking change is explicitly authorized.
- Do not introduce placeholder implementations or unfinished functionality.
- Keep components responsive and accessible.
- Respect religious and cultural traditions when implementing holiday themes and symbols.

## 4. Accessibility

Target WCAG 2.2 AA compliance.

All applicable functionality must support:

- Keyboard navigation.
- Screen readers.
- Visible focus indicators.
- Accessible color contrast.
- Reduced-motion preferences.
- Semantic HTML.
- Accessible component states.

Decorative elements must not interfere with user interaction or assistive technologies.

## 5. Dependency Management and Security

- Use npm as the package manager.
- Maintain package-lock.json.
- Review new dependencies for security, licensing, and maintenance concerns.
- Never disable dependency security protections to resolve build failures.
- Never approve dependency installation scripts without reviewing their purpose.
- Never commit credentials, tokens, or secrets.
- Do not introduce vulnerabilities to satisfy functional requirements.
- Preserve existing GitHub security workflows.
- Investigate security findings before dismissing them.

## 6. Required Validation

Run the following checks before submitting a pull request:

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npm run test:build
```

For changes affecting application behavior or user interfaces, also run:

```bash
npm run test:e2e
```

Install the required Playwright browsers if necessary.

Do not report checks as successful unless they were actually executed and passed.

Document any checks that could not be completed and explain why.

## 7. Versioning and Release Management

FestiveUI uses Changesets and Semantic Versioning.

All six published packages belong to a fixed version group and must maintain synchronized release versions.

### Version Classification

- Patch: Bug fixes, security fixes, and backward-compatible corrections.
- Minor: Backward-compatible features and enhancements.
- Major: Breaking API or compatibility changes.

Do not introduce a major version bump without explicit approval.

### Release-Worthy Changes

For changes affecting published packages:

1. Create a changeset describing the changes.
2. Select the appropriate Semantic Versioning increment.
3. Synchronize the working branch with main.
4. Verify that the intended release version has not already been published.
5. Run Changesets versioning.
6. Update package-lock.json.
7. Review all generated version changes, internal dependency references, and changelogs.
8. Include these changes in the pull request.

Relevant commands:

```bash
npx changeset add
npx changeset version
npm install --package-lock-only
```

For changes that do not require publication, create an empty changeset when required:

```bash
npx changeset add --empty
```

If another release pull request has merged, reconcile version changes against the latest main branch before merging.

Never reuse an already published npm version for new package contents.

## 8. npm Publishing

Production npm publishing is performed exclusively through GitHub Actions.

Workflow:

.github/workflows/release.yml

Authentication:

- npm Trusted Publishing
- OpenID Connect (OIDC)
- No long-lived npm publishing tokens

The release workflow runs after changes reach main and publishes unpublished package versions after successful validation.

### Publishing Restrictions

- Never execute npm publish locally.
- Never execute changeset publish locally.
- Never manually overwrite or remove published packages.
- Never bypass automated validation.
- Never modify Trusted Publishing configurations without authorization.
- Never introduce npm access tokens into repository workflows.

Preserve valid repository metadata in every published package manifest.

Only the six designated FestiveUI packages may be published. Showcase, Storybook, examples, and other internal workspaces must remain private.

## 9. GitHub Actions

Preserve the following workflows:

- ci.yml — Continuous integration
- codeql.yml — Security analysis
- pages.yml — GitHub Pages deployment
- release.yml — Automated npm publishing

Apply least-privilege permissions.

Prefer immutable commit SHA references for third-party GitHub Actions.

Do not weaken workflow security, remove required checks, or bypass failures.

## 10. Documentation

Update relevant documentation whenever changes affect:

- Public APIs.
- React components.
- CSS classes and custom properties.
- Holiday themes.
- Icons and animations.
- Installation and configuration.
- Accessibility.
- Developer workflows.

Keep examples consistent with the published package APIs.

## 11. Pull Request Requirements

Every pull request must include:

- Summary of changes.
- Reason for the changes.
- Affected packages.
- Versioning impact.
- Validation results.
- Security considerations.
- Breaking changes, if applicable.
- Known limitations.
- Related GitHub issues, if applicable.

## 12. Definition of Done

A task is complete when:

- Requested functionality is implemented.
- Applicable tests pass.
- Production builds succeed.
- Accessibility requirements are satisfied.
- Documentation is updated.
- Release metadata is correct.
- Changes are committed and pushed to a working branch.
- A pull request is submitted for human review.

Final merge approval remains the responsibility of the repository maintainer.
