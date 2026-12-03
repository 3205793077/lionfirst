---
id: "cs-net-tcp"
kind: "concept"
subject: "computer"
module: "cs-net"
moduleTitle: "计算机网络"
moduleKind: "outline"
moduleGoal: "能定位一次网络请求卡在哪一层。"
moduleOrder: 4
order: 70
title: "TCP 与 UDP"
summary: "TCP 面向连接、可靠、按序，三次握手建立连接，四次挥手关闭。"
difficulty: 2
minutes: 35
keywords: ["三次握手", "四次挥手", "TIME_WAIT", "滑动窗口", "拥塞控制"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

三次握手：客户端发 SYN，服务器回 SYN+ACK，客户端再发 ACK，确认双方收发能力正常。

四次挥手源于全双工，两方向分别关闭；主动关闭方要等 TIME_WAIT 结束才释放端口。

UDP 不保证送达，适合 DNS 与实时音视频；TCP 用滑动窗口和重传保证可靠有序。
