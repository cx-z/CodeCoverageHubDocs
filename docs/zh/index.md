---
layout: home
title: iOS 与 Android 运行时代码覆盖率
description: 将 LLVM、JaCoCo 真机测试覆盖数据连接到 Git Diff 增量分析和 GitLab MR 逐行覆盖展示。
hero:
  name: CodeCoverageHub
  text: 看见测试执行过的变更代码。
  tagline: 在 iOS 和 Android 真机上采集运行时覆盖率，将执行证据连接到共享分析服务和 GitLab Merge Request。
  image:
    src: /architecture.svg
    alt: 构建工具和移动端 SDK 向共享服务提交数据，服务输出 Web 报告和 GitLab MR 覆盖率。
  actions:
    - theme: brand
      text: 开始接入
      link: /zh/guide/getting-started
    - theme: alt
      text: 了解整体架构
      link: /zh/architecture/overview
    - theme: alt
      text: GitHub 源码
      link: https://github.com/cx-z/CodeCoverageHub
features:
  - title: 真机执行证据
    details: 在内部 Debug 测试中采集 iOS LLVM profile 与 Android JaCoCo exec，本地持久化后由用户主动上传。
    link: /zh/guide/overview
    linkText: 了解平台能力
  - title: 可追溯的分析
    details: Run 绑定不可变 Build，各 Build 独立分析；源码与编译证据充分时，才继承未改代码的历史命中。
    link: /zh/guide/coverage-semantics
    linkText: 理解覆盖率口径
  - title: 在代码评审中查看
    details: 通过 Web 报告或双端共用的 Chrome 扩展，在受支持的 GitLab MR diff 中查看经过身份校验的逐行状态。
    link: /zh/gitlab/
    linkText: 配置 MR 覆盖率
---

## 从你的目标开始

| 目标 | 推荐入口 |
| --- | --- |
| 评估平台是否适合团队 | [项目介绍](./guide/overview) · [支持范围](./roadmap) |
| 部署共享分析服务 | [服务端指南](./server/) |
| 接入内部测试 App | [iOS / LLVM](./ios/) · [Android / JaCoCo](./android/) |
| 理解红色或未知行 | [覆盖率口径](./guide/coverage-semantics) · [问题排查](./guide/faq) |

覆盖率说明代码是否执行过，不证明业务结果正确。当前移动端能力面向内部测试构建与可信内网。[查看完整支持范围](./roadmap)。
