---
title: 仓库与权威文档
description: 查找 CodeCoverageHub 源码仓库、组件指南、问题入口与各契约的权威来源。
---

# 仓库与权威文档


## 源码仓库

| 仓库 | 维护职责 |
| --- | --- |
| [CodeCoverageHub](https://github.com/cx-z/CodeCoverageHub) | 平台首页、仓库导航与跨组件介绍 |
| [CodeCoverageHubDocs](https://github.com/cx-z/CodeCoverageHubDocs) | 本双语公开网站与部署流程 |
| [CodeCoverageServer](https://github.com/cx-z/CodeCoverageServer) | API、登记、引擎、存储、映射与 Web 报告 |
| [LLVMCoverageKit](https://github.com/cx-z/LLVMCoverageKit) | iOS `CodeCoverageKit` SDK 与接入契约 |
| [JaCoCoCoverageKit](https://github.com/cx-z/JaCoCoCoverageKit) | Android runtime、exporter、构建工具与 helper |
| [GitLabCoverageExtension](https://github.com/cx-z/GitLabCoverageExtension) | Chrome 权限、受支持 DOM 与 MR 标记 |

## 按问题找入口

| 问题 | 权威入口 |
| --- | --- |
| 初次部署 | [服务端部署](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/runtime_deployment.md) |
| API / Build / Run 契约 | [服务端 API](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/api.md) |
| iOS 宿主接入 | [SDK README](https://github.com/cx-z/LLVMCoverageKit#readme) 与 [Documentation](https://github.com/cx-z/LLVMCoverageKit/tree/main/Documentation) |
| iOS 构建元数据 / 工具获取 | [构建协作](https://github.com/cx-z/LLVMCoverageKit/blob/main/Documentation/BuildAndMetadata.md) 与 [SDK Issues](https://github.com/cx-z/LLVMCoverageKit/issues) |
| Android runtime / 构建 / helper | [Android README](https://github.com/cx-z/JaCoCoCoverageKit#readme) |
| MR 页面兼容 / 缺少标记 | [扩展 README](https://github.com/cx-z/GitLabCoverageExtension#readme) |
| 本站内容修正 | [文档 Issues](https://github.com/cx-z/CodeCoverageHubDocs/issues) 或页面编辑入口 |

## 内容维护方式

本站负责统一阅读路径、架构概览、概念与接入顺序。组件仓库负责精确 API 字段、工具用法、兼容要求与 release notes。部署时以选定组件版本的文档为准。

组件契约变化时，先更新其权威文档，再同步本站受影响的中英文概览，避免复制完整组件手册。发生冲突并核实后，以源码实现为最终事实来源。

精简英文发现索引见 [llms.txt](https://cx-z.github.io/CodeCoverageHubDocs/llms.txt)。
