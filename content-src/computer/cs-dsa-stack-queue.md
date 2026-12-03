---
id: "cs-dsa-stack-queue"
kind: "concept"
subject: "computer"
module: "cs-dsa"
moduleTitle: "数据结构与算法"
moduleKind: "outline"
moduleGoal: "能用复杂度与常用结构解决真实问题，而不是只会背定义。"
moduleOrder: 2
order: 60
title: "栈与队列"
summary: "栈后进先出、队列先进先出，都是限制访问顺序的线性结构。"
difficulty: 1
minutes: 20
keywords: ["栈", "队列", "循环队列", "调用栈"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

栈只允许在一端压入弹出，数组可实现顺序栈，链表可实现链式栈。

队列在一端入队、另一端出队，数组实现若只移动队头会浪费空间，通常改用循环队列。

易错点：函数调用和递归靠栈保存返回地址与局部变量，递归过深会栈溢出。
