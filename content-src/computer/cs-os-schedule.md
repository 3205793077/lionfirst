---
id: "cs-os-schedule"
kind: "concept"
subject: "computer"
module: "cs-os"
moduleTitle: "操作系统"
moduleKind: "outline"
moduleGoal: "理解进程、内存、文件与并发，解释程序为什么会卡住或崩溃。"
moduleOrder: 3
order: 50
title: "CPU 调度算法"
summary: "调度要在响应时间、吞吐量和公平性之间取舍。"
difficulty: 2
minutes: 25
keywords: ["时间片", "优先级调度", "多级反馈队列", "饥饿"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

先来先服务简单但对短作业不利；时间片轮转响应快，但切换本身有开销。

优先级调度按优先级分配 CPU，需要防止低优先级任务饿死，可引入老化机制。

多级反馈队列按交互型、批处理型分类调度，是通用操作系统常用的折中方案。
