---
id: "cs-dsa-sort"
kind: "concept"
subject: "computer"
module: "cs-dsa"
moduleTitle: "数据结构与算法"
moduleKind: "outline"
moduleGoal: "能用复杂度与常用结构解决真实问题，而不是只会背定义。"
moduleOrder: 2
order: 50
title: "排序算法"
summary: "快排平均最快，归并最稳，堆排序最坏情况也有复杂度保证。"
difficulty: 2
minutes: 30
keywords: ["快速排序", "归并排序", "堆排序", "稳定性"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

冒泡、插入、选择排序平均 O(n²)，适合小数组或基本有序的数据。

快速排序平均 O(n log n)、原地但最坏 O(n²) 且不稳定，归并排序稳定但要额外空间。

堆排序最坏也有 O(n log n) 保证，适合求 top-K；海量数据常用外部归并排序。
