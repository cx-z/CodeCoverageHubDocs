---
layout: home
title: Runtime code coverage for iOS and Android
description: Connect real-device testing with LLVM and JaCoCo analysis, Git diff coverage and GitLab merge request line annotations.
hero:
  name: CodeCoverageHub
  text: See which changes your tests exercised.
  tagline: Collect runtime coverage on iOS and Android. Follow execution evidence from real-device testing to your GitLab merge request.
  image:
    src: /architecture.svg
    alt: Mobile collection and build tools feed a shared server, Web reports and GitLab MR coverage.
  actions:
    - theme: brand
      text: Get started
      link: /guide/getting-started
    - theme: alt
      text: Explore the architecture
      link: /architecture/overview
    - theme: alt
      text: GitHub
      link: https://github.com/cx-z/CodeCoverageHub
features:
  - title: Real-device execution evidence
    details: Capture LLVM profiles on iOS and JaCoCo exec data on Android during internal Debug testing. Persist locally and upload explicitly.
    link: /guide/overview
    linkText: What the platform does
  - title: Traceable analysis
    details: Bind every Run to an immutable Build. Analyze each Build independently and retain historical hits only with sufficient source and compiler evidence.
    link: /guide/coverage-semantics
    linkText: Understand coverage
  - title: Coverage where you review
    details: Browse Web reports or use one Chrome extension for both platforms to see verified line states on supported GitLab MR diffs.
    link: /gitlab/
    linkText: Set up MR coverage
---

## Start with your role

| Goal | Start here |
| --- | --- |
| Evaluate the platform | [Overview](./guide/overview) · [Support boundaries](./roadmap) |
| Deploy the shared service | [Server guide](./server/) |
| Integrate an internal test app | [iOS / LLVM](./ios/) · [Android / JaCoCo](./android/) |
| Understand a red or unknown line | [Coverage semantics](./guide/coverage-semantics) · [Troubleshooting](./guide/faq) |

Coverage describes execution, not business correctness. Current mobile support targets internal test builds and trusted intranets. [Read the supported scope](./roadmap).
