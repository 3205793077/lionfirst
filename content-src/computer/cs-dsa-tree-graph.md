---
id: "cs-dsa-tree-graph"
kind: "concept"
subject: "computer"
module: "cs-dsa"
moduleTitle: "数据结构与算法"
moduleKind: "outline"
moduleGoal: "能用复杂度与常用结构解决真实问题，而不是只会背定义。"
moduleOrder: 2
order: 70
title: "树与图"
summary: "树是无环层级结构，二叉搜索树有序，平衡后查找稳定在 O(log n)。"
difficulty: 2
minutes: 35
keywords: ["二叉搜索树", "红黑树", "BFS", "Dijkstra", "最小生成树"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

二叉搜索树满足左小右大，中序遍历有序，退化成链时查找退化为 O(n)。

平衡树（AVL、红黑树）用旋转维持高度，增删查稳定在 O(log n)，索引与集合类都靠它。

BFS 找无权最短路是 O(V+E)，Dijkstra 求非负权最短路，Prim/Kruskal 求最小生成树。
