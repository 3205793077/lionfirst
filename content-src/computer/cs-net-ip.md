---
id: "cs-net-ip"
kind: "concept"
subject: "computer"
module: "cs-net"
moduleTitle: "计算机网络"
moduleKind: "outline"
moduleGoal: "能定位一次网络请求卡在哪一层。"
moduleOrder: 4
order: 40
title: "IP 地址与子网"
summary: "IPv4 是 32 位地址，子网掩码区分网络号与主机号。"
difficulty: 2
minutes: 30
keywords: ["IPv4", "子网掩码", "CIDR", "最长前缀匹配", "NAT"]
contentKind: "original"
gateLevel: "core"
---

## 讲解

IPv4 是 32 位地址，写成点分十进制，子网掩码区分网络号和主机号。

路由核心是最长前缀匹配：路由器把掩码从长到短比对，选最精确的一条。

易错点：私网地址段是 10.x、172.16-31.x、192.168.x，NAT 靠转换地址复用公网 IP。
