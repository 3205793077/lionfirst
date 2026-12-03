---
id: "cs-arch-number"
kind: "concept"
subject: "computer"
module: "cs-arch"
moduleTitle: "计算机体系结构"
moduleKind: "outline"
moduleGoal: "看懂一台计算机从加电到执行指令的完整链路。"
moduleOrder: 1
order: 50
title: "进制与编码"
summary: "二进制只是存储形式，十六进制是它的四位压缩，补码让减法变成加法。"
difficulty: 2
minutes: 25
keywords: ["二进制", "十六进制", "原码/反码/补码", "溢出"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

二进制、八进制、十六进制是同一位串的不同写法，十六进制一位恰好对应四位二进制。

原码、反码、补码表示有符号整数，补码把减法变成加法，负数补码等于反码加一。

易错点：补码的最小负数没有对应正数，取反会溢出。
