---
id: "cs-os-process"
kind: "concept"
subject: "computer"
module: "cs-os"
moduleTitle: "操作系统"
moduleKind: "outline"
moduleGoal: "理解进程、内存、文件与并发，解释程序为什么会卡住或崩溃。"
moduleOrder: 3
order: 40
title: "进程与线程"
summary: "进程是资源分配的单位，线程是 CPU 调度的单位。"
difficulty: 1
minutes: 25
keywords: ["进程", "线程", "地址空间", "上下文切换"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

进程拥有独立的地址空间、文件描述符等资源，是资源分配的基本单位；线程共享所属进程的地址空间和打开的文件。

线程切换比进程切换轻，因为不用切换页表和地址空间。

易错点：线程共享内存意味着一个线程的严重错误可能拖垮整个进程，多线程写共享数据必须加锁。
