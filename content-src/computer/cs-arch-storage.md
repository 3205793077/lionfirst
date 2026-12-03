---
id: "cs-arch-storage"
kind: "concept"
subject: "computer"
module: "cs-arch"
moduleTitle: "计算机体系结构"
moduleKind: "outline"
moduleGoal: "看懂一台计算机从加电到执行指令的完整链路。"
moduleOrder: 1
order: 60
title: "存储层次"
summary: "从寄存器到硬盘，越靠近 CPU 越快越小越贵，靠局部性串联成金字塔。"
difficulty: 2
minutes: 30
keywords: ["存储层次", "局部性原理", "主存", "外存"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

金字塔自上而下是寄存器、缓存、主存、硬盘/SSD，速度递减、容量递增。

局部性原理是它成立的前提：时间局部性是刚访问过还会再访问，空间局部性是相邻地址会被连续访问。

易错点：内存条断电即失，SSD 属于外存而非内存。
