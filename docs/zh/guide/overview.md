---
title: CodeCoverageHub 是什么？
description: 连接移动端测试、构建证据、Git 变更与代码评审的开源运行时代码覆盖率平台。
---

# CodeCoverageHub 是什么？


CodeCoverageHub 是面向 iOS 和 Android 的开源运行时代码覆盖率平台，将真机与 QA 手工测试的执行证据连接到 Git 变更、Web 报告和 GitLab Merge Request 逐行覆盖率。

测试人员可以在 IDE 覆盖率会话之外运行已插桩的内部测试包。SDK 在本地保存数据，用户主动上传后，服务端使用匹配的构建产物进行分析，并把有效证据投影到变更代码。

## 解决什么问题

整体覆盖率百分比无法直接回答：**这次测试是否执行过当前 MR 修改的代码？** 平台将 MR、测试包与运行数据关联起来，方便开发和 QA 查看变更行及其执行证据。

## 组件分工

| 组件 | 职责 |
| --- | --- |
| LLVMCoverageKit | iOS LLVM 采集、持久化与主动上传 |
| JaCoCoCoverageKit | Android 采集、构建导出与 JaCoCo 分析 helper |
| CodeCoverageServer | 项目登记、Build / Run 接收、分析、Git 映射与报告 |
| GitLabCoverageExtension | 可选的 Chrome 扩展，展示经过校验的 MR 逐行覆盖 |

业务 App 依赖自己的采集 SDK，服务端和扩展独立运行。[Hub 仓库](https://github.com/cx-z/CodeCoverageHub) 提供项目导航；本站由独立的文档仓库维护。

## 一次典型测试循环

1. 向服务端提交业务项目的 MR，获得 Cycle。
2. 构建插桩测试包，登记不可变 Build 产物。
3. 在设备上安装并测试，SDK 本地持久化快照。
4. 从 SDK 控制台主动上传，等待服务端分析。
5. 在 Web 报告或受支持的最新 MR diff 中检查覆盖状态。
6. 后续 Build 重复此流程，历史覆盖仅在映射与平台证据允许时继承。

## 如何理解覆盖率

覆盖率帮助寻找可测量变更代码的执行缺口，不代表断言充分、业务结果正确或所有场景均已覆盖。未知与不可测量状态也需要单独看待。

接下来可阅读[快速开始](./getting-started)、[覆盖率口径](./coverage-semantics)和[支持范围](../roadmap)。
