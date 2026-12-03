---
id: "cs-arch-von-neumann"
kind: "concept"
subject: "computer"
module: "cs-arch"
moduleTitle: "计算机体系结构"
moduleKind: "outline"
moduleGoal: "看懂一台计算机从加电到执行指令的完整链路。"
moduleOrder: 1
order: 70
title: "冯·诺依曼结构"
summary: "程序与数据共用同一存储器，CPU 按取指、译码、执行循环工作。"
difficulty: 1
minutes: 25
keywords: ["冯·诺依曼", "存储程序", "取指-译码-执行", "PC/IR"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

程序与数据共用同一存储器，CPU 按取指、译码、执行循环工作。

PC 存下一条指令地址，IR 存当前指令，ALU 做算术逻辑运算。

“存储程序”让同一套硬件跑不同程序，是通用计算机的根基。

易错点：现代 CPU 一级缓存用改良哈佛结构，并非纯冯·诺依曼。
