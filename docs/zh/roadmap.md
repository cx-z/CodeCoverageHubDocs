---
title: 支持范围与路线图
description: 区分已实现双端能力、未支持场景、发布部署状态与未来 Go 方向。
---

# 支持范围与路线图


## 当前实现

| 范围 | 能力 |
| --- | --- |
| iOS | 内部 Swift iOS 15+ 测试 App 的 LLVM profile、本地持久化与主动上传 |
| Android | Kotlin / Java 主进程 Coverage Debug、exec 持久化、构建 exporter 与 JaCoCo helper |
| 共享服务 | 不可变 Build / Run 接收、独立引擎、Git diff 映射、有条件历史继承与 Web 报告 |
| GitLab | 可选 Chrome 扩展、受支持的最新 MR diff 结构、身份校验后的逐行标记 |
| 文档 | 独立中英文静态网站、本地搜索与 sitemap |

## 明确边界

Android 不支持 Release / R8、Native、次进程和动态代码；当前 iOS 版本没有公开 Objective-C 宿主 facade。扩展不支持历史 diff、GitLab 自定义 HTTPS 端口；其他浏览器尚未支持或测试。

当前部署面向可信内网，不承诺公网多租户托管、覆盖率门禁、GitLab 写入或设备自动上传。覆盖率衡量执行，不证明业务结果正确。

## 接入与分发事项

源码实现不同于某个服务已激活、设备验收完成或所有宿主兼容。每次部署都需要确认 Android runtime / helper 构建、兼容版本及实际项目登记。iOS 构建工具公开获取方式需要通过组件文档或维护入口确认。

资源预算与突然断电行为需要相应验收证据。源码测试或构建通过本身不是该项证明。

## 未来方向

Go 服务与其他运行环境是潜在扩展方向。**Go 采集和分析尚未实现**，没有承诺交付日期或安装流程。

具体开发状态查看各组件 Issues 和 Releases。本页记录稳定能力边界，不保存临时测试会话或部署标识。
