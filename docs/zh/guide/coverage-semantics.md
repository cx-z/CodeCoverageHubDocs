---
title: 覆盖率口径
description: 理解已覆盖、未覆盖、不可测量与未知状态，以及同 Build 分析和保守历史继承。
---

# 覆盖率口径


## 先看逐行状态

| 状态 | MR 展示中的含义 |
| --- | --- |
| 已覆盖 | 适用证据证明可测量行已覆盖 |
| 未覆盖 | 没有完整适用命中，包括明确新增或修改的代码 |
| 不可测量 | 该行没有可测量的覆盖 region |
| 未知 | 现有证据或坐标不足以可靠判断 |

扩展分别使用绿色 `✓`、红色 `×`、灰色 `·` 和橙色 `?`。部分覆盖仍为红色，并标注部分覆盖。尤其是 Android 指令只有部分命中时，不能当作整行完全覆盖。

## 执行证据与 Git 变更

LLVM Source-based Coverage 将运行计数与编译后的 coverage region 关联；JaCoCo 将运行 probe 与匹配的原始 class、源码映射关联。Git 提供变更坐标，不提供执行证据。

产物和运行数据必须对应同一个 Build，不跨 Build 合并 profile / exec。各 Build 独立分析完成后，才考虑历史证据。

## 历史覆盖有条件继承

例如 Build A 覆盖某一行，Build B 仅在上方插入无关代码。如果源码、平台编译证据和 Git 映射能证明适用，该行可以保留历史覆盖。该行本身改变或证明不足时，不能把旧命中直接复制到新坐标。别处出现相同文本，也不能仅凭文字一致借用覆盖。

## 百分比与分母

正式 Build 分析和当前 MR 展示是不同视角。未知、不可测量类别不会被直接计为未覆盖。扩展收到有效百分比时，按 `covered / (covered + uncovered)` 校验；分母为零时没有百分比。

当前配套服务对非严格映射的扩展响应返回类别计数和空百分比；Cycle Web 单独展示当前 MR 比例。扩展没有百分比不等于没有分析。

## 上传成功证明什么

经过验证的回执表示服务端接受了声明的上传对象。分析异步执行，仍可能失败。有效逐行证据还需要分析完成并匹配身份。覆盖率本身只证明执行，不证明业务结果正确。

精确契约见[扩展状态说明](https://github.com/cx-z/GitLabCoverageExtension#coverage-states)、[服务端分析模块](https://github.com/cx-z/CodeCoverageServer/blob/main/knowledge/modules/analysis.md)和 [Android 协议](https://github.com/cx-z/CodeCoverageServer/blob/main/docs/android_protocol.md)。
