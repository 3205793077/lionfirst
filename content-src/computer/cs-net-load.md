---
id: "cs-net-load"
kind: "concept"
subject: "computer"
module: "cs-net"
moduleTitle: "计算机网络"
moduleKind: "outline"
moduleGoal: "能定位一次网络请求卡在哪一层。"
moduleOrder: 4
order: 60
title: "负载均衡"
summary: "负载均衡把流量分摊到多台后端，四层看端口、七层看 URL。"
difficulty: 2
minutes: 25
keywords: ["四层/七层", "轮询", "一致性哈希", "健康检查"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

负载均衡解决单点故障与横向扩展：四层只解析到传输层按 IP+端口分流，七层解析到应用层可按域名、URL 路由。

算法有轮询、加权轮询、最少连接和一致性哈希，会话需要粘性时用后者。

易错点：健康检查与故障摘除是容错关键，节点挂掉必须尽快移出转发列表。
