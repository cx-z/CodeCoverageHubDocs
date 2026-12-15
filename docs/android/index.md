---
title: Android runtime coverage with JaCoCo
description: Build JaCoCoCoverageKit runtime and helper, register a Coverage Debug APK, collect exec data and analyze Kotlin or Java changes.
---

# Android runtime coverage with JaCoCo


[JaCoCoCoverageKit](https://github.com/cx-z/JaCoCoCoverageKit) provides an independent runtime AAR, build tooling, an opt-in Gradle exporter and a server-side JaCoCo helper. Current scope is internal **main-process Coverage Debug** apps using Kotlin or Java.

## Prepare the environment

Build the runtime AAR and helper from source following the selected version's documentation. Do not assume a remotely published AAR. Current runtime instructions specify AGP 8.10.1, JDK 21 and SDK 35; consult them for the complete compatible toolchain.

The server needs the registered Android application, a valid installed helper and the matching JDK. A reachable service alone does not establish engine readiness.

## Build and collect

1. Pin a clean application revision and create a private build context for a full Debug variant.
2. Provide distinct packaging and Run upload credentials as documented; never put Tokens in command-line arguments.
3. Follow `prepare → build → register`. The exporter injects runtime / metadata and exports matching analysis materials.
4. Distribute only the verified registered APK. Rebuilds require a new context; registration retries reuse the frozen artifacts.
5. Expose the SDK console from the host Debug menu, check identity, test, then upload explicitly.

From the JaCoCoCoverageKit repository root, inspect command usage:

```bash
PYTHONPATH=build_tool python3 -m coverage_android --help
```

Build tooling reuses server modules. Configure `COVERAGE_SERVER_ROOT` as documented. Relative tool paths resolve from the owning repository root; explicit absolute paths are supported.

## Evidence and limits

Lifecycle snapshots remain local. Pending objects retain their original Build / Cycle identities across overwrite installs. Validated receipts are required before acknowledgement. There is no client cross-launch merging or automatic background upload.

The server analyzes matching class / exec inputs within one Build. Historical projection needs independent source and compiler proof. Partially hit instructions retain incomplete line-coverage semantics.

Release / R8, Native code, secondary processes and dynamic code are unsupported. Source tests, AAR publication, service activation, device acceptance and host compatibility are separate milestones.

## Detailed guides

Read the [build tools](https://github.com/cx-z/JaCoCoCoverageKit/blob/main/build_tool/README.md), [runtime](https://github.com/cx-z/JaCoCoCoverageKit/blob/main/runtime/README.md), [helper](https://github.com/cx-z/JaCoCoCoverageKit/blob/main/helper/README.md) and [server Android protocol](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/android_protocol.md). Use [Android Issues](https://github.com/cx-z/JaCoCoCoverageKit/issues) for build, collection or helper problems.
