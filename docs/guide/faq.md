---
title: Troubleshooting and FAQ
description: Diagnose missing reports and MR markers by separating service reachability, registration, receipts, analysis and identity.
---

# Troubleshooting and FAQ


## Health succeeds, but there is no report

`/health` checks HTTP reachability only. Confirm project registration, a matching Cycle and Build, received Runs and valid engine dependencies. Then check analysis status. These are separate readiness conditions.

## Upload succeeded, but analysis failed

A Run receipt acknowledges input acceptance, not successful LLVM / JaCoCo analysis. Check artifact identity, engine configuration, fixed source availability and server diagnostics. Retrying an unchanged upload does not repair missing analysis dependencies.

## The phone cannot reach the server

Use the deployment machine's reachable intranet address, not the phone's `127.0.0.1`. Check local network permission and address restrictions documented by your SDK. A browser on the server machine reaching loopback does not prove device connectivity.

## The SDK console is unavailable

For iOS, check the internal compilation condition, SDK product and injected Build metadata against the selected version's troubleshooting guide. For Android, check the full Coverage Debug variant, runtime injection and registered distribution APK. Ordinary Debug / Release packages are not Coverage packages merely because a menu entry exists.

## A newer MR has no green marker from an older Build

Historical inheritance requires source, Git mapping and platform compiler evidence. Changed or unverifiable code cannot borrow old hits. Check [coverage semantics](./coverage-semantics), then the current diff's page identity and server projection status.

## The extension shows no markers

Check the same server address, origin permissions, registered application and applicable analysis. Use the latest supported MR diff. Historical / unknown DOM, stale refs or incompatible resolver schema prevent annotation. Check the [extension guide](../gitlab/).

## Why is a partially covered line red?

A hit on only some measured instructions does not establish complete coverage for the line. The extension retains the uncovered state with a partial label. Unknown and not-measurable are different states.

## Does the website upload or expose my coverage data?

This is a static public documentation site. It does not connect to your analysis deployment, request credentials or upload coverage. Your SDKs, server and extension communicate inside your configured deployment.

## Where should I report a problem?

Use the [component routing table](../resources). Include component versions, the failing step and a sanitized error. Keep Tokens, internal URLs, source text, device identifiers and captured runtime artifacts out of public Issues.
