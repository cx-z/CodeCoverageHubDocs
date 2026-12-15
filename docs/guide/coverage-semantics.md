---
title: Coverage semantics
description: Understand covered, uncovered, not measurable and unknown states, same-Build analysis, and conservative history.
---

# Coverage semantics


## Read line states first

| State | Meaning in MR presentation |
| --- | --- |
| Covered | Applicable evidence establishes coverage of a measurable line |
| Uncovered | No complete applicable hit exists, including definite new or modified code |
| Not measurable | No measurable coverage region exists for the line |
| Unknown | Available evidence or coordinates cannot establish the state reliably |

In the extension these appear as green `✓`, red `×`, gray `·`, and orange `?`. A partially covered line stays red with a partial-coverage label. In particular, Android instruction-level partial hits do not imply full line coverage.

## Execution evidence and Git changes

LLVM source-based coverage connects runtime counters with compiled coverage regions. JaCoCo connects runtime probes with matching original classes and source mappings. Git identifies changed coordinates; it does not supply execution evidence.

Artifacts and runtime data must match the same Build. Profiles / exec data from different Builds are never merged together. Each Build is analyzed independently before any historical evidence is considered.

## Historical coverage is conditional

Suppose Build A covered a line and Build B inserts unrelated code above it. The line may retain historical coverage if source, platform compiler evidence and Git mapping prove applicability. If the line itself changes, or proof is missing, copying an old hit to the new coordinates is invalid. Identical text elsewhere cannot borrow coverage merely because it matches.

## Percentages and denominators

Formal Build analysis and current MR presentation are separate products. Unknown and not-measurable categories are not silently counted as uncovered. Where the extension receives a valid percentage, its check is `covered / (covered + uncovered)`; a zero denominator has no percentage.

The companion server currently returns category counts and a null percentage for non-strict mapped extension responses. Cycle Web separately presents its current MR ratio. A missing extension percentage is not evidence that no analysis occurred.

## What a successful upload proves

A validated receipt proves the server accepted the declared upload object. Analysis is asynchronous and can still fail. Applicable line evidence requires completed analysis and matching identities. Coverage itself proves execution only, not correct business behavior.

For exact contracts see the [extension states](https://github.com/cx-z/GitLabCoverageExtension#coverage-states), [server analysis module](https://github.com/cx-z/CodeCoverageServer/blob/main/knowledge/modules/analysis.md) and [Android protocol](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/android_protocol.md).
