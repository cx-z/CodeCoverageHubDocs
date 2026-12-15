---
title: Android · JaCoCo 运行时覆盖率
description: 构建 JaCoCoCoverageKit runtime 与 helper，登记 Coverage Debug APK，采集并分析 Kotlin / Java 执行证据。
---

# Android · JaCoCo 运行时覆盖率


[JaCoCoCoverageKit](https://github.com/cx-z/JaCoCoCoverageKit) 包含独立 runtime AAR、构建工具、按需启用的 Gradle exporter 与服务端 JaCoCo helper。当前范围是 Kotlin / Java 内部 **主进程 Coverage Debug** App。

## 准备环境

按所选版本文档从源码构建 runtime AAR 与 helper，不假设存在远程发布 AAR。当前 runtime 说明使用 AGP 8.10.1、JDK 21、SDK 35，完整兼容工具链以组件说明为准。

服务端需要已登记 Android 业务项目、有效安装的 helper 与匹配 JDK。服务可达不代表引擎已准备就绪。

## 构建与采集

1. 固定干净业务源码版本，为完整 Debug variant 创建私有构建上下文。
2. 按文档提供独立 packaging 和 Run 上传凭证，不把 Token 放入命令行参数。
3. 执行 `prepare → build → register`。Exporter 注入 runtime / metadata 并导出匹配分析材料。
4. 仅分发通过校验和登记的 APK。重新构建需要新上下文；登记重试复用冻结产物。
5. 从宿主 Debug 菜单打开控制台，检查身份，执行测试并主动上传。

在 JaCoCoCoverageKit 仓库根目录查看命令用法：

```bash
PYTHONPATH=build_tool python3 -m coverage_android --help
```

构建工具复用服务端模块，按文档配置 `COVERAGE_SERVER_ROOT`。相对工具路径以所属仓库根目录解析，也兼容明确绝对路径。

## 证据与边界

生命周期快照只在本地保存；覆盖安装后 pending 仍保留原 Build / Cycle 身份。经过有效回执验证才确认上传。没有客户端跨启动合并或自动后台上传。

服务端仅在同一 Build 内分析匹配 class / exec。历史投影依赖独立源码与编译证明；指令部分命中仍保持整行未完全覆盖语义。

不支持 Release / R8、Native、次进程和动态代码。源码测试、AAR 发布、服务激活、设备验收与宿主兼容性是不同里程碑。

## 详细指南

继续阅读[构建工具](https://github.com/cx-z/JaCoCoCoverageKit/blob/main/build_tool/README.md)、[runtime](https://github.com/cx-z/JaCoCoCoverageKit/blob/main/runtime/README.md)、[helper](https://github.com/cx-z/JaCoCoCoverageKit/blob/main/helper/README.md)和[服务端 Android 协议](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/android_protocol.md)。构建、采集或 helper 问题提交到 [Android Issues](https://github.com/cx-z/JaCoCoCoverageKit/issues)。
