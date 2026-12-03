---
id: "cs-os-memory"
kind: "concept"
subject: "computer"
module: "cs-os"
moduleTitle: "操作系统"
moduleKind: "outline"
moduleGoal: "理解进程、内存、文件与并发，解释程序为什么会卡住或崩溃。"
moduleOrder: 3
order: 30
title: "内存管理"
summary: "虚拟内存靠分页把虚拟地址翻译成物理地址，缺页时才从磁盘换入。"
difficulty: 2
minutes: 30
keywords: ["虚拟内存", "页表", "缺页中断", "分页", "分段"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

虚拟内存给每个进程一整块连续地址空间，页表把虚拟页号映射到物理页框。

分页按固定大小切分，外部碎片基本消除但有内部碎片；分段按逻辑模块切分，长度可变。

访问不在内存的页会触发缺页中断，由操作系统从磁盘换入，所以程序可以大于物理内存。
