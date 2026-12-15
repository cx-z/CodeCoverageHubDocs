---
layout: home
title: Runtime code coverage for iOS and Android
description: Find changed code your iOS and Android real-device tests have not exercised. Connect manual QA evidence to GitLab merge request line coverage.
hero:
  name: CodeCoverageHub
  text: QA tested it. Which changes never ran?
  tagline: See which changed lines your iOS and Android real-device tests exercised. Give developers and QA execution evidence in Web reports and GitLab merge requests.
  actions:
    - theme: brand
      text: Get started
      link: /guide/getting-started
    - theme: alt
      text: See real results
      link: /guide/results
    - theme: alt
      text: GitHub
      link: https://github.com/cx-z/CodeCoverageHub
features:
  - title: Find gaps in changed code
    details: After QA tests a feature and uploads coverage, inspect measurable changed lines without complete execution evidence to focus the next testing pass.
    link: /guide/coverage-semantics
    linkText: Read the line states
  - title: Keep valid testing evidence
    details: When an MR changes, unchanged code can retain historical hits if source, compiler evidence and Git mapping prove they still apply. Modified code needs fresh evidence.
    link: /guide/coverage-semantics
    linkText: Understand historical coverage
  - title: Bring evidence into code review
    details: Developers and QA can inspect line states in Web reports or directly in supported GitLab MR diffs, alongside the changes being reviewed.
    link: /gitlab/
    linkText: Set up MR coverage
---

<script setup>
import { withBase } from 'vitepress'
</script>

## See the testing evidence

**Real iOS / LLVM results, from an authorized internal project.** These matching MR and Web screenshots are cropped and redacted; source code and identities are hidden. This is not a public sample repository, and Android is not demonstrated here.

<div class="coverage-gallery">
<figure>
<h3>In your GitLab MR</h3>
<img :src="withBase('/screenshots/ios-gitlab-lines.webp')" alt="Real GitLab MR gutter with a covered check at line 64, red crosses at 69, 81 and 82, and a not-measurable dot at 75; source redacted." width="300" height="577" loading="lazy">
<figcaption>Line 64 has applicable coverage. Red crosses mark incomplete coverage; they guide the next testing pass. GitLab's diff background colors mean additions/deletions.</figcaption>
</figure>
<figure>
<h3>In the corresponding Web report</h3>
<img :src="withBase('/screenshots/ios-web-evidence.webp')" alt="The same file in Web: Current Build and Historical Inheritance covered labels, plus red Partially Covered labels on lines 69, 81 and 82." width="302" height="505" loading="lazy">
<figcaption>Line 39 uses Current Build evidence; line 64 uses validated Historical Inheritance. Partially Covered stays uncovered; No Hit Source means no complete applicable hit.</figcaption>
</figure>
</div>

[View the full report and evidence explanation](./guide/results) · [Start iOS integration](./ios/) · [Read all line states](./guide/coverage-semantics)

## From testing to review

A feature passes manual testing, but an error-handling branch added in the same MR may never have run. CodeCoverageHub helps you find that execution gap and decide what to exercise next.

1. **Prepare the test package.** Register the application's MR, then build and register an instrumented internal package against a fixed source revision.
2. **Test on a real device.** QA exercises the feature; the SDK saves execution evidence locally.
3. **Upload and wait for analysis.** Trigger upload from the SDK console. The server analyzes matching build artifacts and maps applicable evidence to Git changes.
4. **Review the changed lines.** Inspect the Web report or latest supported GitLab MR diff, then use the gaps to guide another testing pass.

Covered means applicable execution evidence exists. Uncovered means no complete applicable hit exists. Unknown means the available evidence cannot establish a state; not measurable means the line has no measurable coverage region. [Learn to interpret the results](./guide/coverage-semantics).

Coverage shows execution, not correct business behavior. It complements functional checks and assertions.

## Is it a fit for your team?

The platform is designed for teams testing internal iOS and Android packages on real devices, with developers and QA reviewing changes in GitLab. It is open source and deployed in your trusted intranet; the GitLab extension is optional.

Current iOS integration targets Swift apps on iOS 15+. Android targets Kotlin / Java main-process Coverage Debug; Release / R8, Native, secondary processes and dynamic code are unsupported. Check [support boundaries](./roadmap) and the relevant platform guide before integrating.

## Choose your next step

| Goal | Start here |
| --- | --- |
| Evaluate the platform | [Overview](./guide/overview) · [Support boundaries](./roadmap) |
| Deploy the shared service | [Server guide](./server/) |
| Integrate an internal test app | [iOS / LLVM](./ios/) · [Android / JaCoCo](./android/) |
| Understand a red or unknown line | [Coverage semantics](./guide/coverage-semantics) · [Troubleshooting](./guide/faq) |

## How the pieces connect

Build tools register the package identity and analysis artifacts. The iOS LLVM and Android JaCoCo SDKs collect locally and upload on request. One shared server analyzes each Build independently and publishes Web and MR line results.

![Build tools and mobile SDKs send artifacts and execution evidence to a shared server, which publishes Web reports and GitLab MR coverage.](/architecture.svg)

[Explore the architecture](./architecture/overview) · [Find the component repositories](./resources)
