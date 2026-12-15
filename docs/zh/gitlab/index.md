---
title: GitLab MR 逐行覆盖率
description: 安装 Chrome 扩展，在受支持的 GitLab MR diff 中查看服务端验证的 iOS 与 Android 逐行覆盖率。
---

# GitLab MR 逐行覆盖率


[GitLabCoverageExtension](https://github.com/cx-z/GitLabCoverageExtension) 是双端共用的可选 Manifest V3 Chrome 扩展。服务端计算覆盖率，扩展校验适用性并展示。

## 使用条件

需要 Chrome 102+、443 端口 HTTPS GitLab，以及支持 API v1 / MR resolver schema 2 的兼容服务端。服务端必须已有项目登记、适用证据，并启用匿名只读报告端点。不支持 GitLab 自定义 HTTPS 端口和历史 diff。

GitLab 兼容性取决于可识别 DOM 结构，不能概括为所有版本均兼容。文档规定结构内的最新 MR diff 支持 inline 和 side-by-side。

## 安装与授权

1. 获取 release 或克隆[扩展仓库](https://github.com/cx-z/GitLabCoverageExtension)。
2. 打开 `chrome://extensions`，开启开发者模式，选择“加载已解压的扩展程序”，指向包含 `manifest.json` 的目录。
3. 在扩展设置填写可达的 Coverage 服务地址。
4. 打开 MR 后使用“保存并授权”，授予预期服务与 GitLab origin 权限。
5. 打开或刷新最新 MR diff。无需构建步骤或用户 Token。

服务端必须按扩展文档配置只读端点。连接测试成功不会创建项目、Cycle、Build 或报告。

## 标记如何保持适用

扩展将当前最新 `diff_id` 绑定到服务端验证的 MR refs。实际行必须匹配完整 base / start / head 身份、精确新路径和行号。缺失或过期身份时不添加标记，不把旧 Build 行号直接套在新 diff 上。

绿色 `✓` 是已覆盖，红色 `×` 是未覆盖，灰色 `·` 是不可测量，橙色 `?` 是未知。部分覆盖仍为红色；历史或混合证据有来源说明。见[覆盖率口径](../guide/coverage-semantics)。

## 没有标记时

先检查服务端项目登记和适用分析，再检查服务地址 / 授权、最新 diff 选择、协议兼容及 DOM 识别。不支持的页面不会获得猜测标记。

扩展不发送 GitLab 源码文本，不写入 GitLab。权限、隐私和精确路由支持见 [README](https://github.com/cx-z/GitLabCoverageExtension#readme) 与[隐私说明](https://github.com/cx-z/GitLabCoverageExtension/blob/main/PRIVACY.md)。
