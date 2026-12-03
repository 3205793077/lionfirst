---
id: "cs-net-dns"
kind: "concept"
subject: "computer"
module: "cs-net"
moduleTitle: "计算机网络"
moduleKind: "outline"
moduleGoal: "能定位一次网络请求卡在哪一层。"
moduleOrder: 4
order: 20
title: "DNS 解析"
summary: "DNS 把域名翻译成 IP，递归解析器缓存结果，TTL 决定缓存时长。"
difficulty: 2
minutes: 25
keywords: ["DNS", "A/AAAA 记录", "CNAME", "递归解析器", "TTL"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

DNS 是把域名翻译成 IP 的分布式数据库，客户端一般先问本地递归解析器，由它代查并缓存。

记录类型里 A 记录给 IPv4、AAAA 给 IPv6、CNAME 做别名、MX 指向邮件服务器。

易错点：DNS 默认走 UDP 53 端口，响应过大时改用 TCP，且 DNS 本身不加密。
