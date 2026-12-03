---
id: "cs-db-index"
kind: "concept"
subject: "computer"
module: "cs-dbse"
moduleTitle: "数据库与数据建模"
moduleKind: "outline"
moduleGoal: "会用关系模型、SQL 与索引把业务需求变成可靠的数据结构。"
moduleOrder: 5
order: 10
title: "索引与 B+ 树"
summary: "B+ 树多路平衡、叶子串成链表，天生适合范围查询。"
difficulty: 3
minutes: 30
keywords: ["B+ 树", "聚簇索引", "回表", "最左前缀", "写入代价"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

B+ 树是非叶节点只存键的多路平衡树，扇出大所以树矮，叶子串成有序链表，范围查询只需顺序扫叶子。

聚簇索引决定数据行的物理顺序，二级索引叶子存主键值，回表要多查一次。

易错点：索引加速查询却拖慢写入；区分度低的列建索引效果差。
