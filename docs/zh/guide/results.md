---
title: MR 与 Web 报告的真实效果
description: 通过经授权并脱敏的 iOS LLVM 项目，查看对应的 GitLab MR 与 Web 报告截图，理解当前构建与历史覆盖证据。
---

<script setup>
import { withBase } from 'vitepress'
</script>

# MR 与 Web 报告的真实效果

这里展示的是 **iOS / LLVM 的真实分析结果**：在 Chrome 中截取经授权的内部 App MR 及其对应 CodeCoverageServer 报告。原项目为私有项目，不是公开示例仓库。源码、路径和身份信息已遮盖；真实行号、覆盖标记与证据标签保留。本页未演示 Android。

## 同一文件，两种视图

<div class="coverage-gallery">
<figure>

<img :src="withBase('/screenshots/ios-gitlab-lines.webp')" alt="真实 GitLab MR 行号区裁剪图：第 64 行为已覆盖对勾，第 69、81、82 行为红色叉号，第 75 行不可测量；源码已遮盖。" width="300" height="577" loading="lazy">

<figcaption>GitLab MR：扩展实际显示的覆盖标记，源码已脱敏。</figcaption>
</figure>
<figure>

<img :src="withBase('/screenshots/ios-web-evidence.webp')" alt="对应 Web 报告：第 39 行为当前 Build 已覆盖，第 64 行为历史继承已覆盖，第 69、81、82 行为部分覆盖、无完整命中来源。" width="302" height="505" loading="lazy">

<figcaption>Web 报告：同一文件，明确展示状态与证据来源。</figcaption>
</figure>
</div>

| 可见内容 | 如何理解 |
| --- | --- |
| 第 64 行：绿色 `✓` / Covered | 存在适用执行证据。Web 标为 **Historical Inheritance（历史继承）**：经过源码、编译证据和 Git 映射校验，保留先前 Build 的命中，不表示当前包重新执行了该行。 |
| Web 第 39 行：Covered / Current Build | 命中来自当前 Build。第 39 行位于 MR 裁剪范围上方。 |
| 第 69、81、82 行：红色 `×` / Partially Covered | 存在部分覆盖，但不完整，仍归入 **Uncovered（未覆盖）**，筛选时也会保留。这里 **No Hit Source** 表示没有完整适用的已覆盖行来源，不等于完全没有执行。 |
| 第 75 行：灰色 `·` / Not Measurable | 没有可测量覆盖 region，不进入可测量分母。 |

GitLab 的绿/红 **diff 背景表示新增/删除**，不是覆盖率。请看扩展的 `✓`、`×`、`·` 标记。未知（`?`）是另一种状态，本图没有演示未知行。覆盖率证明执行，不证明业务行为正确。

## 对应 Web 报告

<img :src="withBase('/screenshots/ios-web-report.webp')" alt="已脱敏的真实 iOS Web 报告：Completed 状态、1248 已覆盖、155 未覆盖、7605 不可测量、0 未知、88.95% 可测量覆盖率，以及只看未覆盖筛选和文件证据标签。" width="1532" height="510" loading="lazy">

[打开完整尺寸报告截图](/screenshots/ios-web-report.webp)。这是静态图片，不会连接内部服务。

已核对 MR 扩展与 Web 视图来自同一 Cycle、当前 MR 版本与已发布分析。两处均显示 **1,248 已覆盖、155 未覆盖、7,605 不可测量、0 未知**。Web 当前 MR 比例为 `1248 / (1248 + 155) = 88.95%`；部分覆盖仍计入未覆盖。其中 58 行部分覆盖、26 行标记不可达均为未覆盖的子集，不是额外分类，也不会变成绿色命中。这只是一次结果快照，不代表效率收益或典型覆盖目标。

这里展示的是**最新 MR 投影**。正式 Build 报告对应自己的固定 diff 与分母，产品会单独标注，百分比可能不同。扩展可能只显示分类计数而不显示百分比。滚动和视口加载不会改变 MR 总数；尚未标注文件数也不是未覆盖行数。

## 证据与演示范围

底层链路为：iOS SDK 上传执行 profile → 匹配的 Mach-O/dSYM 产物 → 服务端逐 Build LLVM 分析 → 源码、编译和 Git 校验 → 当前 MR 逐行投影 → Web 与扩展展示。截图使用现有已完成分析；本次文档工作没有重新进行真机测试，也没有构造覆盖输入。

截图前，扩展明确显示报告身份已验证。对应 Web 文件提供 Current Build 和 Historical Inheritance 标签，并与 MR 标记提示核对。内部地址、源码、Build/Cycle ID、提交哈希和时间戳不公开。原 App 保持私有，读者可查看这些截图与组件实现，但无法从公开输入独立重放该 App 的这次测量。

本次检查的资源中，没有可直接复用、同时具备真实 MR 与对应报告的独立公开 App；诊断 fixture 和模拟 GitLab 页面均未作为素材。可复现的公开示例仍待补充。这组截图验证 iOS 展示和证据来源，不代表 Android 真机或 MR 验收、测试前后变化演示，或公开运行的服务。

[素材来源与重新生成步骤](https://github.com/cx-z/CodeCoverageHubDocs/blob/main/materials/coverage-screenshots.md) · [覆盖率口径](./coverage-semantics) · [扩展源码](https://github.com/cx-z/GitLabCoverageExtension) · [服务端源码](https://github.com/cx-z/CodeCoverageServer)

## 在自己的 App 中验证

[开始 iOS 接入](../ios/) · [部署服务端](../server/) · [配置 GitLab 扩展](../gitlab/) · [检查接入前提](./getting-started)
