---
id: "cs-se-test"
kind: "concept"
subject: "engineering"
module: "eng-test"
moduleTitle: "测试"
moduleKind: "outline"
moduleGoal: "知道该测什么、怎么测、测到什么程度才算够。"
moduleOrder: 2
order: 10
title: "测试策略"
summary: "测试按粒度分单元、集成、端到端，越靠下反馈越快、定位越准。"
difficulty: 2
minutes: 25
keywords: ["单元测试", "集成测试", "端到端测试", "测试金字塔", "覆盖率"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

单元测试针对最小可测单元，运行快、定位准；集成测试验证模块间接口；端到端测试贴近真实用户但慢且脆。

测试金字塔建议单元测试数量最多、端到端最少，比例比“冰淇淋锥”更健康。

易错点：测试无法替代设计，代码结构差时再多测试也难以维护。
