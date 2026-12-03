---
id: "cs-net-layer"
kind: "concept"
subject: "computer"
module: "cs-net"
moduleTitle: "计算机网络"
moduleKind: "outline"
moduleGoal: "能定位一次网络请求卡在哪一层。"
moduleOrder: 4
order: 50
title: "分层模型与封装"
summary: "OSI 七层与 TCP/IP 四层，封装与分用让每层只操心自己的协议。"
difficulty: 1
minutes: 25
keywords: ["OSI", "TCP/IP", "封装", "分用"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

OSI 七层是物理、数据链路、网络、传输、会话、表示、应用，TCP/IP 通常折成四层。

发送方自上而下封装加首部，接收方自下而上分用逐层拆解。

易错点：分层是职责划分而非实现方式，TCP、IP、HTTP 可以写在一台机器上，但逻辑职责依然分明。
