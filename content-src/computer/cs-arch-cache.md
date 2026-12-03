---
id: "cs-arch-cache"
kind: "concept"
subject: "computer"
module: "cs-arch"
moduleTitle: "计算机体系结构"
moduleKind: "outline"
moduleGoal: "看懂一台计算机从加电到执行指令的完整链路。"
moduleOrder: 1
order: 10
title: "缓存与缓存一致性"
summary: "Cache 用空间换时间，靠命中率把对慢速内存的访问挡在门外。"
difficulty: 2
minutes: 30
keywords: ["Cache", "命中率", "组相联", "写直达", "写回"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

Cache 是位于 CPU 与主存之间的小容量高速存储器，用空间换时间。

常见映射方式有全相联、直接映射和组相联；写策略分写直达与写回，写回性能更好但一致性更难保证。

易错点：Cache 命中仍需若干个时钟周期，不是零成本；顺序扫描大数组会让缓存全部失效。
