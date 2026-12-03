---
id: "cs-dsa-hash"
kind: "concept"
subject: "computer"
module: "cs-dsa"
moduleTitle: "数据结构与算法"
moduleKind: "outline"
moduleGoal: "能用复杂度与常用结构解决真实问题，而不是只会背定义。"
moduleOrder: 2
order: 20
title: "查找与哈希表"
summary: "哈希表平均 O(1) 查找，但依赖好的散列函数，且不保证遍历顺序。"
difficulty: 2
minutes: 25
keywords: ["哈希表", "散列函数", "冲突解决", "负载因子"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

哈希表用散列函数把键映射到桶地址，平均增删查都是 O(1)。

冲突解决分链地址法和开放地址法，Java 的 HashMap 用链表加红黑树。

易错点：容量太小或负载因子过高会退化，哈希表也不保证遍历顺序，要有序得用平衡树或跳表。
