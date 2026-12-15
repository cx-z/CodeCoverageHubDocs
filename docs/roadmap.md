---
title: Support boundaries and roadmap
description: Separate implemented iOS and Android capabilities from unsupported environments, distribution and future Go support.
---

# Support boundaries and roadmap


## Current implementation

| Area | Scope |
| --- | --- |
| iOS | LLVM profiles in internal Swift iOS 15+ test apps; local persistence and explicit uploads |
| Android | Kotlin / Java main-process Coverage Debug, local exec persistence, build exporter and JaCoCo helper |
| Shared server | Immutable Build / Run receipt, separate engines, Git diff mapping, qualified history and Web reports |
| GitLab | Optional Chrome extension, supported latest MR diff structures, identity-checked line annotations |
| Documentation | Independent English / Simplified Chinese static website, local search and sitemap |

## Explicit limits

Android Release / R8, Native code, secondary processes and dynamic code are unsupported. iOS has no public Objective-C host facade in the current version. The extension does not support historical diffs or custom GitLab HTTPS ports; other browsers are not currently supported / tested.

Current deployments target trusted intranets. This project does not promise public multi-tenant hosting, coverage gates, GitLab writes, or automatic device uploads. Coverage measures execution, not business correctness.

## Integration and distribution work

Source implementation is distinct from activation in a particular service, device acceptance and universal host compatibility. Android runtime / helper builds, matching versions and actual service registration must be established for each deployment. Public iOS build-tool availability must be confirmed through its component documentation or maintainer entry.

Resource budgets and sudden-power-loss behavior require their documented acceptance evidence. A passing source test or build alone is not that proof.

## Future direction

Go services and other runtime environments are potential expansion directions. **Go collection and analysis are not implemented.** There is no promised delivery date or installation path.

Use component Issues and Releases for concrete development status. This page records stable capability boundaries rather than transient test sessions or deployment identifiers.
