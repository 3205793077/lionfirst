---
id: "cs-dsa-complexity"
kind: "concept"
subject: "computer"
module: "cs-dsa"
moduleTitle: "数据结构与算法"
moduleKind: "outline"
moduleGoal: "能用复杂度与常用结构解决真实问题，而不是只会背定义。"
moduleOrder: 2
order: 10
title: "时间与空间复杂度"
summary: "大 O 描述规模增大时开销如何增长，O(1) 最好，O(n²) 起步就慢。"
difficulty: 1
minutes: 25
keywords: ["大 O", "渐进复杂度", "时间复杂度", "空间复杂度"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

大 O 描述最坏情况下增长趋势的上界，只保留最高阶项、去掉系数。

常见量级从优到劣：O(1)、O(log n)、O(n)、O(n log n)、O(n²)、O(2ⁿ)。

易错点：嵌套循环的复杂度不一定相乘，break 和提前 return 都会改变实际执行次数。
