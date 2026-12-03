---
id: "cs-net-http"
kind: "concept"
subject: "computer"
module: "cs-net"
moduleTitle: "计算机网络"
moduleKind: "outline"
moduleGoal: "能定位一次网络请求卡在哪一层。"
moduleOrder: 4
order: 30
title: "HTTP 与 HTTPS"
summary: "HTTP 是应用层无状态协议，HTTPS 是 HTTP 跑在 TLS 之上。"
difficulty: 1
minutes: 25
keywords: ["HTTP", "HTTPS", "TLS", "状态码", "Cookie"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

HTTP 是应用层无状态协议，每个请求独立，靠 Cookie、Session 或 Token 维持会话状态。

HTTPS 即 HTTP 跑在 TLS 上：非对称加密交换密钥，再用对称加密传输数据。

易错点：HTTP/2 在一个 TCP 连接上多路复用请求，但仍是明文，需配 HTTPS 才安全。
