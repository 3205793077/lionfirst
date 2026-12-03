---
id: eng-sec-secrets
kind: concept
subject: engineering
module: eng-sec
moduleTitle: 安全基础
moduleKind: outline
moduleGoal: 知道常见的攻击面与防护手段，并对密钥与权限保持敏感。
moduleOrder: 6
order: 10
title: 密钥、权限与最小权限
summary: 把「不要泄露密钥」变成具体可执行的操作规则。
difficulty: 2
minutes: 18
keywords: [密钥, 权限, 最小权限, 环境变量, 日志脱敏]
contentKind: original
gateLevel: strict
---
## 讲解

安全事故里最高频、也最不该发生的一类是**密钥泄露**：把 API Key 写进代码、提交进 Git、打进日志截图发到群里。密钥一旦公开，损失不是「改一下就行」，而是需要轮换、下游清理、排查滥用。

**第一条规则：密钥不进代码仓库。** 代码会进 Git、进镜像、进 CI 产物、进别人的克隆。正确做法是放在环境变量或专门的密钥管理服务里，仓库里只留 `.env.example` 这样的占位说明。

**第二条规则：密钥要能轮换。** 轮换成本是设计出来的——如果换一次 Key 要改十个地方、改五个服务，现实中就不会有人换。**把「轮换要容易」当作设计指标**，而不是出事后的补救项。

**第三条规则：日志不打印敏感字段。** 请求体、Authorization 头、身份证号、手机号、银行卡号在写日志前必须脱敏。日志系统往往有更广的访问权限和更长的保留期，比数据库更容易被批量拖走。

**第四条规则：本地密钥不进版本库。** Android 的签名密钥（keystore）、`.jks`、`.p12`、`.env`、云平台的凭证文件，一律加进 `.gitignore`。已经提交过的密钥，即使后来删除文件，历史记录里还在——**必须同时轮换**。

还有一条容易忽略的：**手机端安全存储**。Expo 应用里可以用系统钥匙串（iOS Keychain / Android Keystore）保存敏感配置，例如 AI 接口的 Key。普通偏好存储只是明文，在 root 设备上可读。

**检查清单**：仓库里搜一遍 `password`、`secret`、`token`、`api_key`、`sk-`；确认 `.gitignore` 覆盖了凭证文件；确认日志脱敏；确认密钥有轮换方案。

## 例子
- 开发者把测试环境的 API Key 硬编码进源码提交到 GitHub | 立刻要做三件事：一、轮换该 Key；二、从 Git 历史里清除痕迹（仅靠删除文件无效）；三、排查该 Key 在公开期间的调用记录。教训是：即使「只是测试环境」的 Key，也要当作生产密钥对待

## 资源
- OWASP Secrets Management Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_CheatSheet.html | 密钥管理的权威实践清单
- GitHub Secret Scanning 文档 | https://docs.github.com/code-security/secret-scanning | 仓库侧自动检测与轮换提醒

## 不同观点
- 安全共识 | 把密钥管理当成工程问题而不是纪律问题：靠人记住规则一定会漏，要靠流程和默认配置
- 现实权衡 | 小团队不需要上复杂的密钥管理系统，一个加密的凭证文件加上明确的轮换周期，往往比没有规范好得多
