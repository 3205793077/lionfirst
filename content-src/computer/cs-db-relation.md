---
id: "cs-db-relation"
kind: "concept"
subject: "computer"
module: "cs-dbse"
moduleTitle: "数据库与数据建模"
moduleKind: "outline"
moduleGoal: "会用关系模型、SQL 与索引把业务需求变成可靠的数据结构。"
moduleOrder: 5
order: 20
title: "关系模型与范式"
summary: "关系模型用表表示实体、主外键表示联系，范式用来消除冗余与更新异常。"
difficulty: 2
minutes: 30
keywords: ["关系模型", "主键/外键", "第一/第二/第三范式", "冗余"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

关系模型用表、行、列组织数据，主键唯一标识一行，外键引用另一张表的主键。

第一范式要求属性不可再分，第二、三范式逐步消除非主属性对码的部分依赖和传递依赖。

易错点：范式越高查询越容易但表越碎，工程上常适度反范式，用冗余换读性能。
