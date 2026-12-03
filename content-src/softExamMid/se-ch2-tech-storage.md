---
id: "se-ch2-tech-storage"
kind: "concept"
subject: "softExamMid"
module: "mid-database"
moduleTitle: "数据库系统工程师"
moduleKind: "exam"
moduleGoal: "掌握数据库系统工程师的数据建模与数据库考点。"
moduleOrder: 6
order: 20
title: "存储与数据库"
summary: "存储按介质与层级分层，关系数据库按范式组织结构化数据。"
difficulty: 2
minutes: 35
keywords: ["存储层次", "RAID", "关系数据库", "范式", "索引"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

数据存储从寄存器、缓存、主存到外存，容量逐级放大、成本逐级下降。

常用 RAID：RAID 0 无冗余，RAID 1 镜像，RAID 5 允许坏 1 块，RAID 6 允许坏 2 块。

关系数据库按范式设计，1NF 属性不可再分，3NF 消除传递依赖，索引与分区是优化重点。
