---
title: iOS · LLVM 运行时覆盖率
description: 在内部 Swift iOS App 集成 LLVMCoverageKit，协同 coveragectl、构建元数据和主动上传。
---

# iOS · LLVM 运行时覆盖率


[LLVMCoverageKit](https://github.com/cx-z/LLVMCoverageKit) 采集 LLVM 运行时 profile。Swift 模块、包产品与 Pod 名称均为 **CodeCoverageKit**。当前宿主接口面向 iOS 15+ Swift App。

## 接入前提

准备宿主支持的 Xcode、内部 Coverage Debug 配置、兼容服务端，以及已登记业务项目和 Cycle。先获取兼容的 `coveragectl`；公开 SDK 仓库不包含该工具，所选版本缺少获取说明时，通过 [SDK Issues](https://github.com/cx-z/LLVMCoverageKit/issues) 确认。

## 宿主与构建步骤

1. 从 `https://github.com/cx-z/LLVMCoverageKit.git` 固定已审查版本，仅链接 `CodeCoverageKit`。
2. 在内部宿主配置开启 `ENABLE_CODE_COVERAGE = YES` 与 `CLANG_COVERAGE_MAPPING = YES`。
3. 在现有启动路径调用 SDK facade，并在 Debug 菜单提供控制台入口。
4. 执行 `coveragectl prepare`，Archive 时把生成的元数据注入 App Bundle。
5. 使用 `coveragectl register` 登记同一 Archive，检查导出 IPA，再分发已登记测试包。

```swift
#if INTERNAL_COVERAGE
import CodeCoverageKit

// 在宿主启动路径调用：
CodeCoverage.start()
#endif
```

Debug 导航入口调用 `CodeCoverage.makeConsoleViewController()`，由宿主导航控制器 push 返回的页面。`INTERNAL_COVERAGE` 是宿主定义的编译条件，并非 SDK 强制名称。

::: warning 构建配置隔离
Xcode 无法在同一 target 内按配置限制 Swift Package 产品依赖。Release 必须物理排除 SDK 时，使用文档中的按配置 CocoaPods 接入等方式，并检查最终 App。仅包裹条件 import 不足以完成物理隔离。
:::

## 采集与上传

启动和后台切换保存本地快照；重启、覆盖安装保留 pending，卸载会丢失本机未上传数据。上传由用户主动触发，使用 gzip，经过严格回执校验后才确认接收。

单 SDK 内置固定版本 LLVM 离线合并引擎，在格式、预算与收益检查通过时合并同 Build 的跨启动输入，否则回退到逐份上传。不跨 Build 合并。设备验收范围与资源限制以对应版本为准。

## 权威接入资料

- [SDK README](https://github.com/cx-z/LLVMCoverageKit#readme)：当前包地址、API 名称与版本要求。
- [Getting Started](https://github.com/cx-z/LLVMCoverageKit/blob/main/Documentation/GettingStarted.md) 与 [Build and Metadata](https://github.com/cx-z/LLVMCoverageKit/blob/main/Documentation/BuildAndMetadata.md)：宿主和构建协作。
- [Runtime Behavior](https://github.com/cx-z/LLVMCoverageKit/blob/main/Documentation/RuntimeBehavior.md)、[Offline Profile Merge](https://github.com/cx-z/LLVMCoverageKit/blob/main/Documentation/OfflineProfileMerge.md) 与 [Troubleshooting](https://github.com/cx-z/LLVMCoverageKit/blob/main/Documentation/Troubleshooting.md)：运行与排查。

元数据和凭证仅进入内部测试产物。SDK 不构建签名 App、不登记二进制、不计算 Git diff。
