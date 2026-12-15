---
title: Platform architecture
description: Follow build artifacts and runtime evidence through independent LLVM and JaCoCo pipelines into shared reports.
---

# Platform architecture


![Build tools and mobile SDKs feed the shared server and report views.](/architecture.svg)

## Data flow

1. Build tools freeze the source identity and register analysis artifacts. iOS contributes Mach-O / dSYM; Android contributes APK and source / original class analysis materials.
2. SDKs collect locally and upload immutable Runs on user request.
3. The shared Python / SQLite server durably receives inputs and requests asynchronous analysis.
4. Trusted project registration selects LLVM or JaCoCo. Each Build is analyzed against its matching artifacts; cross-Build profile or exec merging is forbidden.
5. The server maps changes and qualified historical evidence to the current MR. Web pages and the extension read the results.

## Core entities

| Entity | Meaning |
| --- | --- |
| Project | Registered application identity, repository, GitLab project and trusted platform / engine |
| Cycle | An MR testing lifetime for one registered project |
| Build | Immutable package identity, fixed source snapshot and verified artifacts |
| Run | Immutable uploaded evidence bound to its original Cycle and Build |
| Analysis generation | Durable scheduling identity for newer analyzable inputs |

A new analysis failure does not erase the last successful report. An older successful report still needs applicability checks before representing a newer MR.

## Responsibility boundaries

The SDK does not query Git or calculate MR coverage. Build tools own package identity and artifacts. The server owns analysis, historical inheritance and report truth. The extension validates the page and displays server decisions; it never guesses coverage from source text.

One server, Cycle site and extension can serve both platforms. Each application still needs registration, matching data and valid engine dependencies. The host app does not package server or extension code.

## Two report views

**Formal Build reports** describe one fixed Build. **Current MR projections** present evidence at the current diff coordinates. Proven unchanged code may keep historical hits; changed code needs fresh evidence. These views have distinct identity and denominator rules; see [coverage semantics](../guide/coverage-semantics).

## Deployment and extension points

Current mobile use targets internal packages and trusted intranets. Keep source checkout and mutable runtime data separate. Public documentation hosting on GitHub Pages does not expose or host the analysis service.

A future platform would need its own identity rules, collector, artifact validation, engine and evidence mapping. Go remains unimplemented. See the [server knowledge entry](https://github.com/cx-z/CodeCoverageServer/blob/main/knowledge/README.md) for implementation routes.
