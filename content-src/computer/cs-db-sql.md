---
id: "cs-db-sql"
kind: "concept"
subject: "computer"
module: "cs-dbse"
moduleTitle: "数据库与数据建模"
moduleKind: "outline"
moduleGoal: "会用关系模型、SQL 与索引把业务需求变成可靠的数据结构。"
moduleOrder: 5
order: 30
title: "SQL 与查询优化"
summary: "SQL 声明式描述要什么，优化器决定怎么执行，执行计划决定快慢。"
difficulty: 2
minutes: 30
keywords: ["SQL", "EXPLAIN", "执行计划", "全表扫描", "优化器"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

SQL 是声明式语言：你说“要什么”，优化器决定“怎么取”，执行计划体现实际代价。

先用 EXPLAIN 看执行计划，重点看是否全表扫描、索引有没有命中、估算行数与真实行数差距。

易错点：SELECT * 让优化器难以选索引，也让网络传输变大，列表页只查需要的列。
