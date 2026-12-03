---
id: "cs-os-file"
kind: "concept"
subject: "computer"
module: "cs-os"
moduleTitle: "操作系统"
moduleKind: "outline"
moduleGoal: "理解进程、内存、文件与并发，解释程序为什么会卡住或崩溃。"
moduleOrder: 3
order: 20
title: "文件系统"
summary: "文件系统的核心是把文件名映射到磁盘数据块，inode 是关键结构。"
difficulty: 2
minutes: 25
keywords: ["文件系统", "inode", "目录树", "数据块"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

文件是带名字的一组数据，目录是树形的命名空间，用来组织文件并支持按名查找。

磁盘按块分配文件，常见结构有 FAT 位图和 inode，inode 记录文件属性与数据块位置。

易错点：删除文件通常只是删除目录项或标记 inode 空闲，数据块仍留在磁盘上，所以数据往往还能恢复。
