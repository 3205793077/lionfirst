---
id: eng-sec-attack-surface
kind: concept
subject: engineering
module: eng-sec
moduleTitle: 安全基础
moduleKind: outline
moduleGoal: 知道常见的攻击面与防护手段，并对密钥与权限保持敏感。
moduleOrder: 6
order: 20
title: 常见攻击面与对应防护
summary: 注入、跨站、越权、传输与存储，五类问题各自的防线。
difficulty: 2
minutes: 18
keywords: [注入, XSS, CSRF, 越权, 传输加密]
contentKind: original
gateLevel: strict
---
## 讲解

**注入**：当外部输入被拼接进 SQL、Shell 或模板时，攻击者可以改变语句结构。防线是**参数化查询**——把数据当数据传，而不是拼进语句。同理，Shell 调用要用数组传参而不是字符串拼接。

**跨站脚本（XSS）**：把脚本注入到页面里，在别人的浏览器里执行。防线是**输出编码**——按上下文转义，以及用框架默认的转义机制，不要自己拼 innerHTML。

**跨站请求伪造（CSRF）**：诱导已登录用户的浏览器发出非本人意愿的请求。防线是**令牌机制**（CSRF Token 或 SameSite Cookie）加**关键操作二次确认**。

**越权（水平/垂直）**：登录用户访问了不属于他的数据或功能。这是后端最常见的漏洞，因为它绕过了所有前端限制。防线是**在服务端做对象级与功能级鉴权**，永远不要相信前端传来的 userId 或 roleId。

**传输与存储**：敏感数据在网络上必须走 TLS；本地存储要加密；密码必须用慢哈希加盐（argon2、bcrypt）而不是 MD5 或 SHA1 裸哈希。

**依赖与供应链**：锁定依赖版本、开启自动扫描、定期更新。因为大量入侵事件不是攻击者直接攻进来的，而是通过一个被投毒的依赖包进来的。

一个能落地的习惯：**任何涉及「用户输入 → 系统查询/执行」的代码路径，都要在 code review 时单独看一遍。**这条路径上的 bug 密度远高于其他代码。

## 例子
- 接口返回了当前登录用户的全部订单，前端自己过滤显示自己那几条 | 这是典型的水平越权：越权数据已经从服务端发出去了，前端过滤只是遮住了界面。正确做法是服务端按登录用户过滤，SQL 里就带上 user_id 条件，而不是取出全部再筛

## 资源
- OWASP Top 10 | https://owasp.org/www-project-top-ten/ | 每年更新的权威风险清单
- OWASP 注入Prevention Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html | 各类注入的具体防护写法

## 不同观点
- 安全共识 | 绝大多数业务系统的入侵起点不是加密算法不够强，而是某一行代码信任了不该信任的输入
- 优先级建议 | 如果资源有限，先做三件投入产出比最高的：参数化查询、服务端鉴权、依赖自动更新
