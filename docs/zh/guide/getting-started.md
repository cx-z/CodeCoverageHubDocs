---
title: 快速开始
description: 从服务部署、项目与 Cycle 创建，到 SDK 接入、数据上传与首份覆盖率报告。
---

# 快速开始


本文说明新部署的接入顺序。精确命令、配置结构与兼容版本以组件仓库文档为准；构建测试包前先选定相互兼容的版本。

## 1. 部署服务端

按[服务端指南](../server/)准备可读取的业务源码、GitLab 只读访问、独立运行目录和正确的分析引擎。启动服务，在 `/login/` 登录后进入 `/cycles/`。

被测业务仓库与平台组件仓库不同。登记真实的 GitLab 项目身份和本地源码路径。`/health` 成功仅表示 HTTP 可达。

## 2. 创建 Cycle

在 `/cycles/` 提交已登记业务项目的 GitLab MR 链接，保留返回的 `cycle_id` 供打包工具使用。服务端需要能读取分析所需的固定 Git 对象。

## 3. 接入对应平台

| 平台 | 后续步骤 |
| --- | --- |
| [iOS / LLVM](../ios/) | 集成 `CodeCoverageKit`，开启宿主 coverage mapping，准备兼容的 `coveragectl`，prepare → Archive → register |
| [Android / JaCoCo](../android/) | 构建 runtime AAR 与 helper，配置分析引擎，prepare → build → register |

从固定源码版本构建，仅向内部测试元数据注入受限上传凭证。打包凭证保留在打包机。源码或产物变化时重新创建构建上下文。

## 4. 测试并主动上传

安装已登记的测试包，在 SDK 控制台检查 Cycle / Build 身份和服务地址。执行测试后主动上传。启动和生命周期采集只在本地保存，不会自动发送覆盖数据。

设备需要访问服务端内网地址。手机上的 `127.0.0.1` 指向手机自身。当前 iOS SDK 还限制用户配置地址的范围，见[配置说明](https://github.com/cx-z/LLVMCoverageKit/blob/main/Documentation/Configuration.md)。

## 5. 验证报告

Run 接收成功与分析完成是两个事件。等待 Cycle 分析成功，再检查 Build 身份和逐行状态。数据已接收但没有适用报告时，按[排查指南](./faq)定位。

## 6. 添加 MR 展示

[GitLab 扩展](../gitlab/)是可选组件，需要兼容的报告 API、已授权来源，以及可信部署中的匿名只读报告端点。扩展校验最新 diff 和实际行身份后才添加标记。

## 接入完成标准

- 已登记业务项目和 MR 能正确解析。
- 对应分析引擎和依赖可用。
- 已安装测试包与登记 Build 一致。
- 主动上传获得有效回执，服务端分析成功。
- Web 报告及可选扩展展示适用的执行证据。

精确操作请继续查阅[仓库与权威文档](../resources)。
