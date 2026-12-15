---
title: What is CodeCoverageHub?
description: An open-source runtime code coverage platform connecting mobile testing, build evidence, Git changes and code review.
---

# What is CodeCoverageHub?


CodeCoverageHub is an open-source runtime code coverage platform for iOS and Android. It connects execution evidence from real-device and manual QA testing to Git changes, Web reports, and GitLab merge request line coverage.

A tester can run an instrumented internal package outside an IDE coverage session. The SDK saves coverage locally. After an explicit upload, the server analyzes matching build artifacts and projects applicable evidence onto changed code.

## The problem it addresses

An overall coverage percentage does not directly answer: **Did this testing session exercise the code changed in this MR?** CodeCoverageHub links an MR, its test packages, and collected executions so developers and QA can inspect changed lines and their evidence.

## The components

| Component | Responsibility |
| --- | --- |
| LLVMCoverageKit | iOS LLVM collection, persistence and explicit uploads |
| JaCoCoCoverageKit | Android collection, build export and JaCoCo analysis helper |
| CodeCoverageServer | Registration, Build / Run receipt, analysis, Git mapping and reports |
| GitLabCoverageExtension | Optional Chrome presentation of verified MR line coverage |

The application depends on its SDK. The server and extension run separately. The [Hub repository](https://github.com/cx-z/CodeCoverageHub) provides project navigation; this independent repository hosts the documentation website.

## A typical testing loop

1. Submit an application's MR to the server and obtain a Cycle.
2. Build an instrumented test package and register its immutable Build artifacts.
3. Install it on devices and test. SDK snapshots persist locally.
4. Upload from the SDK console; wait for server analysis.
5. Review the Web report or the latest supported MR diff.
6. Repeat for subsequent Builds. Historical evidence is retained only when mapping and platform evidence permit it.

## What coverage can tell you

Coverage identifies execution gaps in measurable changed code. It does not establish assertion quality, correct outcomes or full scenario coverage. Unknown and not-measurable states remain distinct from uncovered code.

Continue with [getting started](./getting-started), [coverage semantics](./coverage-semantics), or the [support matrix](../roadmap).
