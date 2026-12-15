---
title: iOS runtime coverage with LLVM
description: Integrate LLVMCoverageKit in an internal Swift iOS app and coordinate coveragectl, build metadata and explicit uploads.
---

# iOS runtime coverage with LLVM


[LLVMCoverageKit](https://github.com/cx-z/LLVMCoverageKit) collects LLVM runtime profiles. Its Swift module, package product and Pod are named **CodeCoverageKit**. The current host surface targets Swift apps on iOS 15+.

## Before integrating

Prepare host-supported Xcode, an internal Coverage Debug configuration, a compatible server and registered application / Cycle. Obtain compatible `coveragectl` tooling first. The public SDK repository does not include that tool; if acquisition instructions are missing for your version, ask through [SDK Issues](https://github.com/cx-z/LLVMCoverageKit/issues).

## Host and build steps

1. Pin a reviewed SDK version from `https://github.com/cx-z/LLVMCoverageKit.git` and link only `CodeCoverageKit`.
2. Enable `ENABLE_CODE_COVERAGE = YES` and `CLANG_COVERAGE_MAPPING = YES` on the internal host configuration.
3. Call the facade from the established startup path and expose its console from a Debug menu.
4. Run `coveragectl prepare`; inject the generated metadata into the App Bundle while archiving.
5. Register the same Archive with `coveragectl register`, verify the exported IPA, then distribute the registered package.

```swift
#if INTERNAL_COVERAGE
import CodeCoverageKit

// In the app's startup path:
CodeCoverage.start()
#endif
```

In a Debug navigation action, use `CodeCoverage.makeConsoleViewController()` and push the returned controller using the host navigation controller. `INTERNAL_COVERAGE` is a host-defined compilation condition, not an SDK requirement.

::: warning Configuration isolation
Xcode cannot scope one target's Swift Package product dependency by build configuration. If Release must physically exclude SDK code, use a configuration-scoped integration such as the documented CocoaPods setup and inspect the final app. A conditional import alone is insufficient.
:::

## Collection and upload

Startup and background transitions persist local snapshots. Relaunch and overwrite installation preserve pending data; uninstalling loses local unuploaded data. Upload is explicit. Requests use gzip, and strict receipt validation precedes acknowledgement.

The single SDK includes a pinned LLVM offline merge engine. It can merge compatible inputs from the same Build across launches under format, budget and benefit checks; fallback preserves individual uploads. It never merges across Builds. Device acceptance and resource limits remain version-specific.

## Authoritative instructions

- [SDK README](https://github.com/cx-z/LLVMCoverageKit#readme) for current package URL, API names and version requirements.
- [Getting Started](https://github.com/cx-z/LLVMCoverageKit/blob/main/Documentation/GettingStarted.md) and [Build and Metadata](https://github.com/cx-z/LLVMCoverageKit/blob/main/Documentation/BuildAndMetadata.md) for host / build coordination.
- [Runtime Behavior](https://github.com/cx-z/LLVMCoverageKit/blob/main/Documentation/RuntimeBehavior.md), [Offline Profile Merge](https://github.com/cx-z/LLVMCoverageKit/blob/main/Documentation/OfflineProfileMerge.md) and [Troubleshooting](https://github.com/cx-z/LLVMCoverageKit/blob/main/Documentation/Troubleshooting.md) for operational details.

Keep upload metadata and credentials inside internal artifacts. The SDK does not build or sign the App, register binaries, or calculate Git diffs.
