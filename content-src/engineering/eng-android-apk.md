---
id: eng-android-apk
kind: concept
subject: engineering
module: eng-android
moduleTitle: Android 生态与打包
moduleKind: outline
moduleGoal: 从零把一个应用打成可安装的 APK 并看懂它的构成。
moduleOrder: 5
order: 10
title: 一个 APK 里到底有什么
summary: 看懂安装包结构、签名与安装流程，才知道问题出在哪。
difficulty: 2
minutes: 18
keywords: [APK, DEX, 签名, 安装, aapt, resources]
contentKind: original
gateLevel: strict
---
## 讲解

APK 本质上是一个 **ZIP 包**，里面装的是编译后的代码、资源、签名和元数据。解开来大致是这几类：

**代码**：`classes.dex`（Dalvik 可执行文件）——Java/Kotlin 代码编译后的字节码。新版系统上同一个 APK 里可能有 `classes2.dex`、`classes3.dex`，因为单个 dex 有 64K 方法数上限，超出就拆成多个。原生库放在 `lib/arm64-v8a/`、`lib/x86_64/` 等目录下，**同一个应用可以为不同 ABI 打包不同的原生库**。

**资源**：`resources.arsc` 是编译后的资源表，`res/` 里是布局、图片、字体等。`assets/` 放不会编译的原始文件。

**元数据**：`AndroidManifest.xml` 在发布包里是二进制格式，需要用工具反编译才能看，里面声明了包名、权限、组件（Activity/Service/Receiver）和最低系统版本。

**签名**：`META-INF/` 下的签名文件。Android 要求所有 APK 必须签名，且**升级安装必须与原应用签名一致**，否则系统会拒绝安装——这也是「同一个应用不同渠道包不能覆盖升级」的原因。

**安装流程**大致是：校验签名 → 解压到 `/data/app/` → 优化 dex（可选）→ 写包管理数据库 → 通知系统。首次启动还会扫描并建立桌面图标。

实用命令：`aapt dump badging app.apk` 能读出包名、版本、权限和启动 Activity；`apksigner verify --print-certs app.apk` 能读出签名指纹和签名方案。

## 例子
- 同事发来一个 APK 装不上，提示「应用未安装」 | 最常见的原因是签名冲突：这个包和你手机里已有的同包名应用签名不同（不同开发者或不同机器的 debug 密钥）。先确认包名，再确认签名指纹是否一致

## 资源
- Android 官方文档 · APK 结构 | https://developer.android.com/guide/topics/manifest/app-structure | 官方对包内各部分的说明
- Android 开发者文档 · 应用签名 | https://developer.android.com/studio/publish/app-signing | v1/v2/v3/v4 签名方案的差异

## 不同观点
- 工程经验 | 排查 APK 问题最有效的顺序是：包名 → 签名 → 版本号 → ABI → 权限。前两步能解决绝大多数「装不上」
- 一个趋势 | App Bundle（aab）交付让商店按设备下发对应 ABI 的原生库，安装包体积明显下降，但自测时需要用 bundletool 拆分生成 APK
