---
id: "cs-arch-io"
kind: "concept"
subject: "computer"
module: "cs-arch"
moduleTitle: "计算机体系结构"
moduleKind: "outline"
moduleGoal: "看懂一台计算机从加电到执行指令的完整链路。"
moduleOrder: 1
order: 40
title: "I/O 与中断"
summary: "中断让 CPU 不必空等设备，DMA 把成块搬运交给硬件。"
difficulty: 2
minutes: 25
keywords: ["中断", "DMA", "I/O 方式", "设备驱动"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

程序查询方式让 CPU 一直等设备，中断方式让设备就绪后主动发信号，CPU 才去处理数据。

DMA 控制器直接在外设与内存之间搬运成块数据，只在开始和结束时打断 CPU，适合磁盘与网卡。

易错点：中断处理要保存现场，开销虽小但频繁中断反而拖慢系统。
