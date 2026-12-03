---
id: "cs-os-syscall"
kind: "concept"
subject: "computer"
module: "cs-os"
moduleTitle: "操作系统"
moduleKind: "outline"
moduleGoal: "理解进程、内存、文件与并发，解释程序为什么会卡住或崩溃。"
moduleOrder: 3
order: 60
title: "系统调用与用户态"
summary: "用户程序不能直接操作硬件，必须通过系统调用请求内核服务。"
difficulty: 2
minutes: 25
keywords: ["系统调用", "用户态/内核态", "陷入指令", "库函数"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

系统调用是用户态进入内核态的入口，由陷入指令触发，切换时保存恢复现场并做权限检查。

read、write 是系统调用的包装，而 sprintf 这类纯计算库函数不需要进内核。

易错点：函数调用不切换特权级，系统调用一定会切换，两者是不同的概念。
