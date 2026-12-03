---
id: "cs-os-virtual"
kind: "concept"
subject: "computer"
module: "cs-os"
moduleTitle: "操作系统"
moduleKind: "outline"
moduleGoal: "理解进程、内存、文件与并发，解释程序为什么会卡住或崩溃。"
moduleOrder: 3
order: 70
title: "虚拟化与容器"
summary: "虚拟机虚拟的是硬件，容器共享内核，靠命名空间与 cgroup 做隔离。"
difficulty: 2
minutes: 25
keywords: ["虚拟化", "Hypervisor", "容器", "命名空间", "cgroup"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

虚拟机通过 Hypervisor 把物理硬件抽象成多台虚拟机，隔离强但开销大、启动慢。

容器共享宿主机内核，用命名空间做视图隔离、用 cgroup 做资源限制，打包快、开销小但隔离弱于虚拟机。

易错点：Docker 不是虚拟机，它不含完整操作系统内核，内核仍由宿主机提供。
