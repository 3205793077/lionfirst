---
id: "cs-net-debug"
kind: "concept"
subject: "computer"
module: "cs-net"
moduleTitle: "计算机网络"
moduleKind: "outline"
moduleGoal: "能定位一次网络请求卡在哪一层。"
moduleOrder: 4
order: 10
title: "网络排障与抓包"
summary: "先 ping 判断可达，再用 traceroute 看路径，最后抓包定位协议层问题。"
difficulty: 2
minutes: 25
keywords: ["ping", "traceroute", "tcpdump", "Wireshark", "排障"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

分层排障：ping 测可达性，traceroute 看丢包在哪一跳，nc 测端口，curl 看应用层响应。

抓包是最可靠的一步，能看到真实的 TCP 三次握手、重传和异常状态码。

易错点：ping 通只说明网络层可达，服务只监听 127.0.0.1 时外网依然连不上。
