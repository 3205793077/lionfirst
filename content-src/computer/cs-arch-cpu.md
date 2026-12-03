---
id: "cs-arch-cpu"
kind: "concept"
subject: "computer"
module: "cs-arch"
moduleTitle: "计算机体系结构"
moduleKind: "outline"
moduleGoal: "看懂一台计算机从加电到执行指令的完整链路。"
moduleOrder: 1
order: 20
title: "CPU 与指令集"
summary: "CPU 由运算器、控制器和寄存器组组成，ISA 是软硬件之间的契约。"
difficulty: 2
minutes: 30
keywords: ["ISA", "CISC", "RISC", "寄存器", "流水线"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

CPU 由运算器、控制器和寄存器组组成，按时钟节拍执行取指、译码、执行。

CISC（x86）指令长度不定、靠微码兼容；RISC（ARM、RISC-V）指令精简定长。

易错点：ISA 是软硬件之间的契约，不等于芯片的具体实现，同一 ISA 可有多种实现。
