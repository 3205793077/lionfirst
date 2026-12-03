---
id: "cs-os-concurrency"
kind: "concept"
subject: "computer"
module: "cs-os"
moduleTitle: "操作系统"
moduleKind: "outline"
moduleGoal: "理解进程、内存、文件与并发，解释程序为什么会卡住或崩溃。"
moduleOrder: 3
order: 10
title: "并发与死锁"
summary: "死锁需要互斥、请求并保持、不可剥夺、循环等待四个条件同时成立。"
difficulty: 3
minutes: 30
keywords: ["死锁", "四条件", "银行家算法", "信号量", "互斥锁"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

死锁四个必要条件：互斥、请求并保持、不可剥夺、循环等待，破坏任意一个即可预防。

解决思路分预防、避免、检测与恢复四类；银行家算法属于避免，用安全序列判断能否分配。

实际系统更多依赖超时、信号量和加锁顺序约定来规避死锁。
