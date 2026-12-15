---
title: 部署共享服务端
description: 配置 CodeCoverageServer、登记业务项目、准备分析依赖，并将运行数据与源码分离。
---

# 部署共享服务端


[CodeCoverageServer](https://github.com/cx-z/CodeCoverageServer) 接收 Build 和 Run，分派独立 LLVM / JaCoCo 分析，维护 Git 映射，并提供 Web / 扩展报告。Python / SQLite 服务当前面向可信内网。

## 部署顺序

1. 阅读所选版本的[运行部署指南](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/runtime_deployment.md)。
2. 将 `config/server.example.json` 复制为机器本地 `config/server.json`，配置独立 runtime root。
3. 在 runtime root 准备项目注册表，填写真实业务仓库、GitLab 项目、平台 / 引擎和允许的应用身份。
4. 配置 GitLab / Git 只读访问，安装对应分析依赖。Android 需要有效 helper / JDK，iOS 需要兼容 LLVM 工具。
5. 停服状态创建初始管理员，再以 `./start_coverage_server.sh` 启动。
6. 在 `/login/` 登录，进入 `/cycles/`，提交已登记业务项目的 MR。

精确配置与账号命令见[项目登记](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/project_registry.md)和[日常使用](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/daily_workflow.md)。

## 访问边界

| 凭证 / 访问方式 | 用途 |
| --- | --- |
| Web Session | 平台账号与授权 Cycle 工作台 |
| Packaging Token | 受限的打包机登记操作 |
| Run upload Token | 受限的设备探测 / Run 提交 |
| 服务端 GitLab 凭证 | 服务端只读验证 MR |
| 匿名只读端点 | 扩展所需的可选可信网络报告读取 |

高权限凭证不进入测试设备或公开文档仓库。启用扩展读取后，可达客户端可读取相关报告，因此服务网络暴露范围应符合预期。GitHub Pages 仅托管本站静态文档。

## 验证什么

HTTP 健康、项目登记、引擎就绪、Build / Run 有效接收和分析成功是不同检查。新输入触发异步分析。较新分析失败时，需要检查上次成功报告的身份与适用性。

运行数据包括配置、状态、数据库、输入产物、分析和日志，保留在源码包和 Git 之外。使用文档规定的保留 / 清理工具；LLVM compaction 规则不允许删除 Android 原始输入。

继续查阅 [HTTP API](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/api.md)、[运行数据生命周期](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/runtime_data_lifecycle.md)或[知识导航](https://github.com/cx-z/CodeCoverageServer/blob/main/knowledge/README.md)。
