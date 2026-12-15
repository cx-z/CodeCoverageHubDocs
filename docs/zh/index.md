---
layout: home
title: iOS 与 Android 运行时代码覆盖率
description: 找出 iOS 与 Android 真机测试尚未执行到的变更代码，将 QA 手工测试证据关联到 GitLab MR 逐行覆盖率。
hero:
  name: CodeCoverageHub
  text: QA 测过了，哪些变更还没执行到？
  tagline: 看见 iOS 和 Android 真机测试执行过的变更行，让开发与 QA 在 Web 报告和 GitLab Merge Request 中查看执行证据。
  actions:
    - theme: brand
      text: 开始接入
      link: /zh/guide/getting-started
    - theme: alt
      text: 了解测试流程
      link: /zh/#from-testing-to-review
    - theme: alt
      text: GitHub 源码
      link: https://github.com/cx-z/CodeCoverageHub
features:
  - title: 找出变更代码的执行缺口
    details: QA 测试功能并上传覆盖数据后，检查哪些可测量变更行仍缺少完整执行证据，为下一轮补测提供线索。
    link: /zh/guide/coverage-semantics
    linkText: 理解逐行状态
  - title: 保留仍然有效的测试证据
    details: MR 更新后，源码、编译证据与 Git 映射能证明适用的未改代码可保留历史命中；修改过的代码需要新证据。
    link: /zh/guide/coverage-semantics
    linkText: 理解历史覆盖
  - title: 在代码评审中查看测试证据
    details: 开发与 QA 可在 Web 报告或受支持的 GitLab MR diff 中，结合正在评审的改动检查逐行覆盖状态。
    link: /zh/gitlab/
    linkText: 配置 MR 覆盖率
---

## 从测试到代码评审 {#from-testing-to-review}

一个功能通过了手工测试，但同一 MR 新增的异常处理分支可能从未运行。CodeCoverageHub 帮助你发现这个执行缺口，判断下一轮需要补测什么。

1. **准备测试包。** 登记业务项目的 MR，从固定源码版本构建并登记已插桩的内部测试包。
2. **真机执行测试。** QA 操作功能，SDK 在本地保存执行证据。
3. **主动上传，等待分析。** 从 SDK 控制台触发上传，服务端使用匹配的构建产物分析，并将适用证据映射到 Git 变更。
4. **检查变更行。** 在 Web 报告或受支持的最新 GitLab MR diff 中查看状态，根据缺口开展下一轮测试。

已覆盖表示存在适用执行证据；未覆盖表示没有完整适用命中；未知表示现有证据不足以判断；不可测量表示该行没有可测量覆盖 region。[了解如何解读结果](./guide/coverage-semantics)。

覆盖率说明代码是否执行过，不证明业务结果正确，可与功能检查和断言配合使用。

## 适合你的团队吗？

平台面向在真机上测试内部 iOS 和 Android 包、并使用 GitLab 评审变更的开发与 QA 团队。平台开源，部署在自己的可信内网；GitLab 扩展为可选组件。

当前 iOS 接入面向 iOS 15+ Swift App；Android 面向 Kotlin / Java 主进程 Coverage Debug，不支持 Release / R8、Native、次进程和动态代码。接入前请检查[支持范围](./roadmap)和对应平台指南。

## 选择下一步

| 目标 | 推荐入口 |
| --- | --- |
| 评估平台是否适合团队 | [项目介绍](./guide/overview) · [支持范围](./roadmap) |
| 部署共享分析服务 | [服务端指南](./server/) |
| 接入内部测试 App | [iOS / LLVM](./ios/) · [Android / JaCoCo](./android/) |
| 理解红色或未知行 | [覆盖率口径](./guide/coverage-semantics) · [问题排查](./guide/faq) |

## 各组件如何协作

构建工具登记测试包身份和分析产物；iOS LLVM 与 Android JaCoCo SDK 本地采集，由用户主动上传；共享服务按 Build 独立分析，提供 Web 与 MR 逐行结果。

![构建工具与移动端 SDK 向共享服务提交构建产物和执行证据，服务输出 Web 报告与 GitLab MR 覆盖率。](/architecture.svg)

[了解整体架构](./architecture/overview) · [查找组件仓库](./resources)
