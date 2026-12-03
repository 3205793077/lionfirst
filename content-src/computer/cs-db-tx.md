---
id: "cs-db-tx"
kind: "concept"
subject: "computer"
module: "cs-dbse"
moduleTitle: "数据库与数据建模"
moduleKind: "outline"
moduleGoal: "会用关系模型、SQL 与索引把业务需求变成可靠的数据结构。"
moduleOrder: 5
order: 40
title: "事务与 ACID"
summary: "事务把多条操作绑成整体，靠日志与并发控制保证原子、隔离、持久。"
difficulty: 3
minutes: 30
keywords: ["ACID", "WAL", "MVCC", "隔离级别", "回滚"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

ACID 指原子性、一致性、隔离性、持久性：全成或全败、满足约束、并发互不干扰、提交不丢。

实现靠 WAL 预写日志，先写日志再改数据，崩溃后可重做或回滚；MVCC 用多版本让读不阻塞写。

易错点：隔离级别越高并发越低，MySQL 默认 RR 仍可能幻读。
