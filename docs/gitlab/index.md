---
title: GitLab merge request coverage
description: Install the Chrome extension and display server-verified iOS and Android coverage on supported GitLab merge request diffs.
---

# GitLab merge request coverage


[GitLabCoverageExtension](https://github.com/cx-z/GitLabCoverageExtension) is an optional Manifest V3 Chrome extension shared by both mobile platforms. The server calculates coverage; the extension validates applicability and renders it.

## Requirements

Use Chrome 102+, GitLab over HTTPS on port 443, and a compatible server supporting API v1 / MR resolver schema 2. The server needs the registered project, applicable evidence and enabled anonymous read-only report endpoints. Custom GitLab HTTPS ports and historical diffs are unsupported.

GitLab compatibility depends on recognizable DOM structure rather than a universal GitLab release claim. Inline and side-by-side latest MR diffs are supported within the documented structure.

## Install and authorize

1. Obtain a release or clone the [extension repository](https://github.com/cx-z/GitLabCoverageExtension).
2. Open `chrome://extensions`, enable Developer mode, choose **Load unpacked**, and select the directory containing `manifest.json`.
3. In extension settings, enter the reachable Coverage server URL.
4. With the MR open, use **Save and authorize** and grant the intended server / GitLab origin permissions.
5. Open or reload the latest MR diff. No build step or user Token is required.

The server must be configured for the extension's documented read-only endpoints. A successful connection test does not create a project, Cycle, Build or report.

## How markers stay applicable

The extension binds the active latest `diff_id` to server-validated MR refs. Actual rows must match full base / start / head identity, exact new path and line number. Missing or stale identity prevents annotation. It does not copy old Build line numbers onto a newer diff.

Green `✓` means covered, red `×` uncovered, gray `·` not measurable and orange `?` unknown. Partial coverage stays red. Historical or mixed evidence is labeled. See [coverage semantics](../guide/coverage-semantics).

## Missing markers

Check server project registration and applicable analysis first. Then check server URL / permissions, latest diff selection, protocol compatibility and recognized DOM. An unsupported page receives no guessed markers.

The extension neither sends GitLab source text nor writes to GitLab. Permission, privacy and exact route support are documented in the [README](https://github.com/cx-z/GitLabCoverageExtension#readme) and [privacy statement](https://github.com/cx-z/GitLabCoverageExtension/blob/main/PRIVACY.md).
