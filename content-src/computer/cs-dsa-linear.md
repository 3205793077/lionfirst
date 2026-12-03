---
id: "cs-dsa-linear"
kind: "concept"
subject: "computer"
module: "cs-dsa"
moduleTitle: "数据结构与算法"
moduleKind: "outline"
moduleGoal: "能用复杂度与常用结构解决真实问题，而不是只会背定义。"
moduleOrder: 2
order: 30
title: "线性表：数组与链表"
summary: "数组按下标 O(1) 随机访问，链表插入删除方便但查找要遍历。"
difficulty: 1
minutes: 25
keywords: ["数组", "链表", "顺序表", "随机访问"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

顺序表元素连续存放，下标访问 O(1)，中间插入删除要搬移元素，O(n)。

链表用指针串联节点，插入删除 O(1)，但按下标访问要遍历，O(n)。

易错点：链表插入 O(1) 的前提是已知前驱节点，找位置本身仍是 O(n)。
