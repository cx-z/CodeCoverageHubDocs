---
title: Real coverage in MR and Web reports
description: Read matching GitLab MR and Web coverage screenshots from an authorized, redacted iOS LLVM project, including current and historical evidence.
---

<script setup>
import { withBase } from 'vitepress'
</script>

# Real coverage in MR and Web reports

These are **real iOS / LLVM results**, captured in Chrome from an authorized internal application MR and its corresponding CodeCoverageServer report. The project is private, not a public sample repository. Source code, paths and identities are hidden; line numbers, coverage markers and evidence labels are preserved. Android is not demonstrated here.

## One file, two views

<div class="coverage-gallery">
<figure>

<img :src="withBase('/screenshots/ios-gitlab-lines.webp')" alt="Cropped real GitLab MR gutter: line 64 has a covered check, lines 69, 81 and 82 have red crosses, and line 75 is not measurable; source code is redacted." width="300" height="577" loading="lazy">

<figcaption>GitLab MR · actual extension markers, with source code redacted.</figcaption>
</figure>
<figure>

<img :src="withBase('/screenshots/ios-web-evidence.webp')" alt="Matching Web report: line 39 is Covered from Current Build, line 64 is Covered through Historical Inheritance, and lines 69, 81 and 82 are Partially Covered with No Hit Source." width="302" height="505" loading="lazy">

<figcaption>Web report · the same file, with explicit state and evidence source.</figcaption>
</figure>
</div>

| What is visible | How to read it |
| --- | --- |
| Line 64: green `✓` / Covered | Applicable execution evidence exists. Web labels this line **Historical Inheritance**: a prior Build's hit remains applicable after source, compiler evidence and Git mapping checks. It is not a new execution claim for the current package. |
| Line 39 in Web: Covered / Current Build | This hit comes from the current Build. Line 39 is above the cropped MR area. |
| Lines 69, 81 and 82: red `×` / Partially Covered | Some coverage exists, but it is incomplete. These lines stay in **Uncovered**, including when filtering. **No Hit Source** here means no complete applicable covered-line source; it does not mean zero execution. |
| Line 75: gray `·` / Not Measurable | No measurable coverage region; excluded from the measurable denominator. |

GitLab's green/red **diff backgrounds mean additions/deletions**, not coverage. Read the extension's `✓`, `×` and `·` markers. Unknown (`?`) is a separate state; this capture does not demonstrate an unknown line. Coverage establishes execution, not correct business behavior.

## Corresponding Web report

<img :src="withBase('/screenshots/ios-web-report.webp')" alt="Redacted real iOS Web report with Completed status, 1248 covered, 155 uncovered, 7605 not measurable, zero unknown, 88.95% measurable coverage, an uncovered-only filter and file detail evidence labels." width="1532" height="510" loading="lazy">

[Open the report screenshot at full size](/screenshots/ios-web-report.webp). This is a static image; it does not connect to the internal service.

The MR extension and Web view were checked against the same Cycle, current MR revision and published analysis. Both show **1,248 covered, 155 uncovered, 7,605 not measurable and 0 unknown**. The Web current-MR ratio is `1248 / (1248 + 155) = 88.95%`; partial coverage stays in the uncovered count. The 58 partially covered and 26 marked unreachable rows are subsets of uncovered, not extra categories or green hits. These are one snapshot's results, not a performance claim or a typical coverage target.

This is the **latest MR projection**. The formal Build report has its own fixed diff and denominator, and is labeled separately by the product; its percentage may differ. The extension may show category counts without a percentage. Scrolling and viewport loading do not change the MR totals, and an unannotated file count is not an uncovered-line count.

## Evidence and scope

The underlying chain is the iOS SDK's uploaded execution profiles → matching Mach-O/dSYM artifacts → server LLVM analysis per Build → source/compiler/Git validation → current MR line projection → Web and extension rendering. The capture uses existing completed analysis; this documentation work did not run a new device test or manufacture coverage inputs.

The extension visibly reported that report identity had been verified before capture. The matching Web file provided Current Build and Historical Inheritance labels; MR tooltip states were checked against them. Internal URLs, source text, Build/Cycle IDs, commit hashes and timestamps are not published. The source application remains private, so readers can inspect these screenshots and the component implementation, but cannot independently replay this exact application's measurement from public inputs.

No standalone public application with a verified real MR and corresponding report was available among the inspected resources. Diagnostic fixtures and simulated GitLab pages were excluded. A reproducible public sample remains future work. These screenshots demonstrate iOS presentation and provenance; they do not establish Android device or MR acceptance, a testing-before/after sequence, or a live public service.

[Screenshot source and regeneration procedure](https://github.com/cx-z/CodeCoverageHubDocs/blob/main/materials/coverage-screenshots.md) · [Coverage semantics](./coverage-semantics) · [Extension source](https://github.com/cx-z/GitLabCoverageExtension) · [Server source](https://github.com/cx-z/CodeCoverageServer)

## Try it with your application

[Start iOS integration](../ios/) · [Deploy the server](../server/) · [Set up the GitLab extension](../gitlab/) · [Check prerequisites](./getting-started)
