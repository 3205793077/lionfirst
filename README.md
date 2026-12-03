# 知行学习 · StudyHub

一个跨学科的移动端学习 App —— **11 门学科 · 75 个模块 · 362 个内容单元**，按「通识 / 工具与工程 / 思想与生活 / 考证」四类分组装进一个可以随时打开的库。

**默认完全离线**：不需要注册、没有账号、不上传任何数据。唯一的例外是你自己在「我的 → AI 辅助」里填了接口地址与 Key 之后，只有那部分功能才会联网，而且请求只发往你填的地址。

---

## 📦 下载

| 渠道 | 链接 |
| --- | --- |
| **Release 页（推荐）** | https://github.com/3205793077/lionfirst/releases/tag/v2.0.0 |
| 源码 zip | https://github.com/3205793077/lionfirst/archive/refs/heads/main.zip |
| v1.0.0 旧版 APK | https://github.com/3205793077/lionfirst/releases/download/v1.0.0/study-hub-v1.0.0-arm64-v8a.apk |

APK 包名 `com.zhixing.studyhub`，arm64-v8a，Android 7.0+，下载后传到手机点击安装（需允许「安装未知来源应用」）。

> 国内网络访问 GitHub 慢的话，把直链套一层镜像前缀即可，例如 `https://ghproxy.net/` + 直链。

## 功能

| 模块 | 说明 |
| --- | --- |
| 今日 | 计划第几天、连续打卡、**队列驱动的今日任务**、继续上次学习、考试倒计时 |
| 学科库 | **四类分组**（通识 / 工具与工程 / 思想与生活 / 考证）+ 库总览（队列 / 笔记 / 资源 / 搜索入口） |
| 学科 | 模块化大纲、学习路径时间线、可选题库、全量大纲 |
| 单元 | **9 种内容类型**分别渲染：概念 / 长文 / 案例 / 书目 / 词条 / 句子拆解 / 话术 / 公式 / 资源 |
| 计划 | 「28 天计划」与「**我的队列**」双视图，可勾选打卡并记录学习时长 |
| 练习 | 题库降级为**可选练习包**，只有需要刷题的学科才有；错题本按四类筛选 |
| 搜索 | **全局搜索**，中文按 2-gram、英文按词，分单元 / 书名 / 术语 / 笔记 / 资源五类结果 |
| 笔记 | 任意单元 1 次点击写入，按挂载点自动归类，可导出 Markdown |
| 队列 | 自己排的学习顺序，可排期、上下移、今日页直接消费 |
| 资源库 | 外部书、课、工具与官方大纲入口，只存链接与备注 |
| 统计 | 四类分组聚合 + 各学科进度 + 近 7 天时长 + 错题排行 |
| 我的 | 每日目标、考试倒计时、**笔记/队列/资源导出**、**AI 配置（Base URL / Key / 模型）**、数据清空 |

### 里面有什么

| 学科 | 模块 | 单元 | 题目 | 覆盖内容 |
| --- | --- | --- | --- | --- |
| 📈 经济学 | 6 | 28 | 15 | 微观 · 宏观 · 货币金融 · 中国经济 · 经济哲学 · 经济法 |
| 💻 计算机原理 | 5 | 38 | 18 | 体系结构 · 数据结构与算法 · 操作系统 · 网络 · 数据库 |
| 🛠️ 工程实践 | 6 | 11 | 0 | 开发流程与 Git · 测试 · 运维 · 脚本 · Android 生态与打包 · 安全基础 |
| 🎓 软考中级 | 11 | 25 | 20 | 软件设计师 / 网络工程师 / 评测师 / 电商设计师 / 嵌入式 / 数据库 / 监理师 / 集成项目管理 / 信息安全 / 运维管理 / 多媒体 |
| 🎓 软考高级 | 5 | 25 | 20 | 系统分析师 · 架构设计师 · 项目管理师 · 网络规划设计师 · 系统规划与管理师 |
| 🧮 会计 | 8 | 50 | 18 | 初会实务与经济法 · 中级实务 / 财务管理 / 经济法 · 报表分析 · 成本决策 · 分录案例 |
| 📗 CPA 衔接 | 6 | 40 | 20 | 会计 · 审计 · 财务成本管理 · 经济法 · 税法 · 公司战略 |
| 🌿 哲学 | 5 | 25 | 0 | 西方哲学 · 中国哲学 · 人生与人心 · 生活决策场景库 · 处世与沟通 |
| ⚖️ 法律 | 13 | 27 | 0 | 法理 · 宪法 · 民法总则 · 合同 · 物权 · 侵权 · 婚姻 · 继承 · 劳动 · 公司 · 消保 · 诉讼仲裁 · 刑法 |
| 📖 文学 | 5 | 49 | 16 | 分级书单 · 诗词精读 · 现当代与世界文学 · 鉴赏写作 · 传统待客 |
| 🔤 英语 | 5 | 44 | 18 | 音标与发音 · 词汇体系 · 语法核心 · 长难句拆解 · 短篇精读与写作 |
| **合计** | **75** | **362** | **145** | |

### 九种内容类型

| 类型 | 数量 | 字数 | 用来做什么 |
| --- | --- | --- | --- |
| concept 概念 | 275 | 74 120 | 知识点主体 |
| essay 长文 | 10 | 15 393 | 教科书正文，带小标题 |
| case 案例 | 14 | 10 791 | 情境 → 诊断 → 建议 |
| book 书目 | 10 | 5 381 | 一本书一张卡，含书评要点与名句出处 |
| term 词条 | 13 | 4 037 | 法条速查、术语表 |
| sentence 句子拆解 | 10 | 7 772 | 诗词与长难句逐句拆 |
| script 话术 | 10 | 6 871 | 原则 + 能直接照着说的话 + 反面示范 |
| formula 公式 | 10 | 9 633 | 公式卡，含适用边界与算例 |
| resource 资源 | 10 | 7 366 | 工具、教材与素材入口 |

内容不是随手写的：全部走 `content-src/` 下的 Markdown 源，经构建期脚本编译、带门禁校验后产出 TypeScript。引文必须有出处、连续引用不超过 2 句、课程笔记必须署名、真题必须标年份批次 —— 不合规直接拒收。

---

## 快速开始

~~~bash
cd study-hub
npm install
npm run build:content   # 编译内容源（产物不入库，需先跑一次）
npx expo start          # 启动开发服务器
~~~

**在手机上打开（推荐）**

1. 手机安装 **Expo Go**（App Store / 应用商店搜 "Expo Go"）
2. 确保手机和电脑在同一个 Wi-Fi
3. 终端里按 `a` 扫码，或用 Expo Go 扫终端显示的二维码

**在浏览器里预览**

~~~bash
npx expo start --web
~~~

Web 版和手机版是同一套代码，Web 端还能直接部署成静态站点。

---

## 打包成可安装的 App

### 方式一：EAS 云端打包（无需本地装 Android Studio）

~~~bash
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile preview
~~~

产物是一个 `.apk`，传到手机上点击安装即可。首次构建需要 Expo 账号（免费），构建过程在云端完成。

### 方式二：本地打包

需要本机装好 Android Studio + JDK 17 + Android SDK：

~~~bash
npx expo prebuild --platform android
cd android && ./gradlew assembleRelease
~~~

iOS 需要 macOS + Xcode：

~~~bash
npx eas-cli@latest build --platform ios
~~~

**国内网络加速**（可选）：Maven Central 直连通常只有几 KB/s，用仓库自带的 init 脚本把阿里云镜像插到最前面：

~~~bash
cd android && ./gradlew assembleRelease --init-script ../scripts/gradle-mirrors.init.gradle
~~~

**Gradle 发行包下载失败时怎么办。** `gradlew` 自带的 Java 下载器在部分网络环境下会被 TLS 直接掐断，报 `SSLHandshakeException: Remote host terminated the handshake` —— 但同一地址用 `curl` 是正常的。所以手动放进 wrapper 缓存即可：

~~~bash
cd android && ./gradlew --version || true   # 先让 wrapper 建出带 hash 的缓存目录
DIST=$(find ~/.gradle/wrapper/dists/gradle-<版本>-bin -mindepth 1 -maxdepth 1 -type d | head -1)
curl -L -o $DIST/gradle-<版本>-bin.zip \
  https://mirrors.cloud.tencent.com/gradle/gradle-<版本>-bin.zip
touch $DIST/gradle-<版本>-bin.zip.ok
~~~

> `scripts/build-apk-local.sh` 已经把这一步自动化了（预置发行包 → 应用低内存参数 → 构建 → 产物拷回交付目录）。它还会把工程复制到**本地盘**再构建，避开下面说的 NFS 假死问题。

### 方式二·补：内存受限的机器（2~4GB）怎么打

RN 0.88 的 release 构建要现场编译 React Native 的原生 C++ 代码（Fabric 组件、TurboModule spec），内存不够会直接 OOM。仓库里备好了一整套调优参数，一条命令打包：

~~~bash
bash scripts/build-apk.sh
~~~

脚本会做三件事：

1. 把 `scripts/android-low-memory.properties` 覆盖到 `android/gradle.properties`（原文件备份为 `gradle.properties.bak`）
2. 只编 `arm64-v8a` 一个架构，关掉 R8 压缩
3. 用 `--init-script ../scripts/gradle-mirrors.init.gradle` 挂上阿里云 Maven 镜像

几个关键取舍，都是实测踩出来的：

| 参数 | 为什么 |
| --- | --- |
| `kotlin.compiler.execution.strategy=in-process` | Kotlin 编译器跑进 Gradle 守护进程，不再单开一个 JVM。原来守护进程 1G + Kotlin 320m 两个进程抢内存，编译 `react-native-screens` 时一直在 GC 里打转，20 分钟没编完；换成 in-process 后几分钟就过了 |
| `reactNativeArchitectures=arm64-v8a` | 原生 C++ 每多一个架构就多编一遍，耗时几乎翻倍 |
| `android.enableMinifyInReleaseBuilds=false` | R8 很吃内存，小内存机器上容易直接 OOM |
| `org.gradle.workers.max=1` + `parallel=false` | 别让 Gradle 同时开多个进程抢内存 |

> **另外一个大坑：别在 NFS / 网络盘上构建。** Android 构建会频繁遍历产物目录做 `stat` 调用，在 NFS 上单次 `stat` 要 4~5 毫秒，成千上万次累积起来就是「假死」——Gradle 进程 CPU 占用为 0，日志半天不动。构建前把工程复制到本地磁盘（`npm ci` 装依赖比 `tar` 拷贝快一个数量级），或者把 `build/` 目录指到本地盘。

### 方式三：直接导出 Web 版

~~~bash
npm run export:web
~~~

产物在 `dist/`，是纯静态文件，可以托管到任意静态服务器。

Web 端采用 **SPA 模式**（`web.output: 'single'`），只有一个 `index.html`，所有路由由前端接管。因此部署时需要把未匹配的路径回退到 `index.html`：

- Netlify：建 `public/_redirects`，写入 `/* /index.html 200`
- Vercel：`vercel.json` 里加 `{"rewrites": [{"source": "/:path*", "destination": "/"}]}`
- 本地预览：`npm run serve:dist`（自带 fallback）

> 为什么用 SPA 而不是静态预渲染？React Native Web 与 `react-native-safe-area-context` 在服务端渲染与浏览器首次渲染之间存在结构差异，会触发 hydration 不匹配。移动端（Expo Go / APK）没有这个问题，也不受影响。

---

## 内容怎么来的（v2 的核心变化）

v1 的内容是直接写在 `src/content/*.ts` 里的 TypeScript 对象。v2 改成 **Markdown + front-matter 源**，构建期编译成 TypeScript 产物，**产物不入库**（`src/content/generated/` 已在 `.gitignore` 里）。

~~~
content-src/
  manifest.json        # 11 学科 / 75 模块的骨架声明（模块的权威来源）
  engineering/         # 每个学科一个目录，目录名 = 学科 id
    eng-dev-undo.md    # 一个文件 = 一个内容单元，文件名 = 单元 id
  _WRITING-GUIDE.md    # 写作契约（写内容前必读）
  _build-report.md     # 自动生成的构建报告（按学科与类型的数量、字数）
~~~

一个单元文件长这样：

~~~markdown
---
id: law-contract-life
kind: concept
subject: law
module: law-contract
moduleTitle: 合同
moduleKind: outline
moduleGoal: 合同的订立效力、履行、违约与几类典型合同的特殊规则。
moduleOrder: 4
order: 10
title: 合同的成立、格式条款与违约责任
summary: 从要约到赔偿，把一份合同会出问题的地方按顺序排好。
difficulty: 2
minutes: 18
keywords: [要约, 承诺, 格式条款, 违约金]
contentKind: original
gateLevel: strict
---

## 讲解
（正文段落，空行分段）

## 例子
- 场景 || 说明

## 不同观点
- 立场 || 主张

## 资源
- 标题 || 链接 || 备注
~~~

**门禁是硬的。** `scripts/build-content.mjs` 会逐条校验：summary 至少 8 个字、按 kind 校验小节数量、引文必须有出处、连续引号不超过 2 句、course-note 必须署名、exam 必须标年份批次、id 全局唯一、模块元信息必须与 manifest 一致。任何一条不过就拒收并指出具体文件与原因。

~~~bash
npm run build:content   # 编译 + 门禁 + 产物 + 搜索索引 + 构建报告
npm run check:content  # 只校验，不写产物（CI 用）
~~~

批量写作时不必手抄 front-matter 里的模块元信息，用装配脚本：

~~~bash
node scripts/author-content.mjs content-src/_drafts/law-a.json
~~~

草稿 JSON 里只写 id / module / 正文，脚本从 manifest 取 `moduleTitle`、`moduleKind`、`moduleGoal`、`moduleOrder` 填进去。

---

## 目录结构

~~~
src/
  app/                        # expo-router 路由，每个文件即一个页面
    (tabs)/                   # 底部导航
      index.tsx               #   今日（队列驱动）
      library.tsx             #   学科库（四类分组）
      plan.tsx                #   计划（28 天计划 / 我的队列）
      practice.tsx            #   练习（可选练习包）
      stats.tsx               #   统计（四类聚合）
      settings.tsx            #   我的（导出 / AI 配置）
    subject/[id].tsx          #   学科详情（模块化）
    subject/[id]/outline.tsx  #   全量大纲
    subject/[id]/path.tsx     #   学习路径
    unit/[subjectId]/[unitId].tsx  # 单元页（笔记 / 队列 / 跨学科链接）
    search.tsx notes.tsx queue.tsx resources.tsx   # 搜索 / 笔记 / 队列 / 资源
    quiz/[subjectId].tsx      #   答题页
  components/
    ui.tsx                    #   公共组件：Card / Chip / ProgressBar / Button ...
    unit-renderer.tsx         #   按 9 种 kind 分发渲染单元
    module-renderer.tsx       #   模块卡片与单元行
    queue-panel.tsx export-modal.tsx
  content/                    # 内容层，与 UI 完全解耦
    types.ts                  #   v2 数据模型（唯一契约）
    index.ts                  #   学科注册表 + 分组元信息 + 查询函数
    generated/                #   构建产物（不入库）
  store/
    progress.tsx              #   进度 / 打卡 / 时长 / 答题 / 设置
    notes.tsx                 #   笔记（独立存储）
    library.tsx               #   学习队列 + 资源库（独立存储）
  lib/
    date.ts                   #   日期与计划推算
    search.ts                 #   中英文分词 + 倒排索引 + 五类结果
    ai-config.ts              #   AI 配置（Key 存 SecureStore）
  theme/                      #   颜色、间距、圆角、字号
content-src/                  # 内容源（Markdown + front-matter）
scripts/                      # 构建、校验、截图、交互回归、打包脚本
~~~

---

## 开发脚本

~~~bash
npm run typecheck        # 先编译内容再跑 tsc 全量类型检查
npm run build:content    # 编译内容源 + 门禁校验 + 产物 + 搜索索引
npm run check:content    # 只校验内容（CI 用）
npm run export:web       # 导出 Web 静态产物到 dist/
npm run export:android   # 导出 Android bundle（验证移动端可编译）
npm run serve:dist       # 本地起静态服务器预览 dist/（含 SPA fallback）
npm run shots            # Playwright 逐页截图 + 收集控制台错误（18 页）
npm run test:interaction # Playwright 交互回归（答题判分 / 打卡 / 持久化）
npm run android:build    # 一键打 release APK（低内存友好，见上文）
~~~

直接用 shell 跑的辅助脚本：

~~~bash
bash scripts/build-apk.sh                 # 打包 release APK
node scripts/author-content.mjs <draft>   # 草稿 JSON → 内容单元
node scripts/build-content.mjs --strict-all  # 存量单元也按 strict 门禁校验
python3 scripts/make-icons.py             # 重新生成 App 图标
~~~

---

## 数据存储

全部在本机，分四个独立的 key，彼此不覆盖，升级不丢数据：

| key | 内容 |
| --- | --- |
| `study-hub:progress:v1` | 已掌握单元、已完成任务、答题成绩与错题、打卡日期、每日学习时长、设置项（storageVersion 2） |
| `study-hub:notes:v1` | 笔记 |
| `study-hub:library:v1` | 学习队列 + 资源库 |
| 系统钥匙串（SecureStore） | AI 接口的 API Key（Web 端退回本地存储，界面上会明确提示） |

- 「我的 → 笔记与队列」可以导出 Markdown，弹窗内一键复制
- 导出内容**不包含** API Key
- 无账号、无埋点、无上传；除你自己填的 AI 接口外不产生任何网络请求

---

## 技术栈

Expo SDK 58 · React Native 0.88 · React 19 · TypeScript（strict）· expo-router · AsyncStorage · expo-secure-store · expo-clipboard

---

## 已知限制与下一步

- **内容体量仍在爬坡。** 骨架已是 11 学科 / 75 模块 / 362 单元，但距离完整规划（每科 20% 长文、哲学 60 个生活场景、文学 60 本书单、英语 48 音标与 400 词条）还有距离 —— 这块是持续生产，不是工程问题。
- 计划按「首次打开 App 的日期」起算 4 周，第 5 周起会循环展示最后一周内容
- 考试倒计时需要手动填写日期，没有内置日历选择器
- 跨学科链接（crossLinks）目前只在单元页展示，尚未做全站反向索引
- 内容为编写时的知识快照，法规与考试大纲请以官方最新版本为准
- **法律学科的全部内容为通识性整理，不构成法律意见**，具体个案请咨询执业律师
