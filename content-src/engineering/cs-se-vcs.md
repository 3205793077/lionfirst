---
id: "cs-se-vcs"
kind: "concept"
subject: "engineering"
module: "eng-dev"
moduleTitle: "开发流程与版本控制"
moduleKind: "outline"
moduleGoal: "建立一条从本地写代码到团队协作的完整工作流。"
moduleOrder: 1
order: 20
title: "版本控制与 Git"
summary: "Git 存的是快照而非差异，提交、分支、合并构成协作主线。"
difficulty: 1
minutes: 25
keywords: ["Git", "提交", "分支", "合并冲突", "快照"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

Git 是分布式版本控制，每个克隆都有完整历史，提交记录的是文件快照而非差异。

分支只是指向某个提交的轻量指针，切分支几乎零成本，合并通过三方合并完成。

易错点：提交历史应小而聚焦，别把“改格式”和“改逻辑”混在同一次提交里。
