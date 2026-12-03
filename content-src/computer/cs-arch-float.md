---
id: "cs-arch-float"
kind: "concept"
subject: "computer"
module: "cs-arch"
moduleTitle: "计算机体系结构"
moduleKind: "outline"
moduleGoal: "看懂一台计算机从加电到执行指令的完整链路。"
moduleOrder: 1
order: 30
title: "浮点数与精度"
summary: "IEEE 754 用尾数×2^指数表示实数，0.1 因此无法被精确存储。"
difficulty: 2
minutes: 25
keywords: ["IEEE 754", "尾数", "指数", "精度", "舍入"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

IEEE 754 单精度用 1 位符号、8 位指数、23 位尾数，双精度是 1+11+52。

尾数位数有限，0.1 在二进制里是无限循环小数，存储时按就近舍入截断，累加后出现 0.1+0.2≠0.3。

易错点：比较浮点数应设容差而不是直接用等号。
