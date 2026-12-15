---
title: Repositories and authoritative documentation
description: Find CodeCoverageHub source repositories, component guides, issue trackers and the source of each contract.
---

# Repositories and authoritative documentation


## Source repositories

| Repository | What it owns |
| --- | --- |
| [CodeCoverageHub](https://github.com/cx-z/CodeCoverageHub) | Platform home, repository navigation and cross-component introduction |
| [CodeCoverageHubDocs](https://github.com/cx-z/CodeCoverageHubDocs) | This bilingual public website and deployment workflow |
| [CodeCoverageServer](https://github.com/cx-z/CodeCoverageServer) | APIs, registration, engines, storage, mapping and Web reports |
| [LLVMCoverageKit](https://github.com/cx-z/LLVMCoverageKit) | iOS `CodeCoverageKit` SDK and its integration contracts |
| [JaCoCoCoverageKit](https://github.com/cx-z/JaCoCoCoverageKit) | Android runtime, exporter, build tools and helper |
| [GitLabCoverageExtension](https://github.com/cx-z/GitLabCoverageExtension) | Chrome permissions, supported DOM and MR annotations |

## Route a question

| Question | Authoritative entry |
| --- | --- |
| First deployment | [Server deployment](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/runtime_deployment.md) |
| API / Build / Run contract | [Server API](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/api.md) |
| iOS host integration | [SDK README](https://github.com/cx-z/LLVMCoverageKit#readme) and [Documentation](https://github.com/cx-z/LLVMCoverageKit/tree/main/Documentation) |
| iOS build metadata / tooling availability | [Build coordination](https://github.com/cx-z/LLVMCoverageKit/blob/main/Documentation/BuildAndMetadata.md) and [SDK Issues](https://github.com/cx-z/LLVMCoverageKit/issues) |
| Android runtime / build / helper | [Android README](https://github.com/cx-z/JaCoCoCoverageKit#readme) |
| MR page compatibility / missing markers | [Extension README](https://github.com/cx-z/GitLabCoverageExtension#readme) |
| Website correction | [Documentation Issues](https://github.com/cx-z/CodeCoverageHubDocs/issues) or the page's edit link |

## Maintenance model

This site owns the unified reading path, architecture overview, concepts and integration sequence. Component repositories own exact API fields, tooling, compatibility requirements and release notes. Follow documentation at your selected component version when deploying.

When a component contract changes, update its authoritative documentation first and the affected website overview in both languages. Avoid copying complete component manuals into this repository. Source implementation remains the final authority when a conflict is verified.

For a compact English discovery index, see [llms.txt](https://cx-z.github.io/CodeCoverageHubDocs/llms.txt).
