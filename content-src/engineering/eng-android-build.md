---
id: eng-android-build
kind: concept
subject: engineering
module: eng-android
moduleTitle: Android 生态与打包
moduleKind: outline
moduleGoal: 从零把一个应用打成可安装的 APK 并看懂它的构成。
moduleOrder: 5
order: 20
title: 从源码到可安装包：构建链与变体
summary: 理解编译打包的每一步，以及为什么手机上装不上开发包。
difficulty: 2
minutes: 18
keywords: [Gradle, 构建变体, ABI, 混淆, 渠道包]
contentKind: original
gateLevel: strict
---
## 讲解

Android 的构建是一条固定的流水线：**源码 → 编译 → 资源处理 → 合并 → dex → 打包 → 签名**。每一步都能单独出问题，定位时先判断「坏在哪一步」。

**编译阶段**：Java/Kotlin 源码编译成 class，再用 D8/R8 转成 dex。R8 在 release 时还会做**代码压缩与混淆**（把类名方法名替换成 a、b、c），并能按规则移除未使用的代码。混淆会让崩溃堆栈变得难读，线上崩溃统计通常需要保留 mapping 文件。

**资源处理阶段**：资源编译成二进制格式，同时生成 `R` 类里的资源 ID 常量。资源 ID 是编译期分配的，所以运行时不能按字符串名找资源。

**合并与 dex**：库模块、AAR 依赖的资源会与主模块合并；所有 class 文件汇总后统一转 dex。

**打包签名**：打成 APK（本地分发）或 AAB（商店交付），然后用 keystore 签名。**签名密钥丢了，发布渠道的更新能力就丢了**，所以密钥必须备份。

**构建变体**是理解「为什么我的代码没生效」的关键。Gradle 的变体由 buildType（debug/release）与 flavor（渠道、产品形态）组合决定，优先级是 flavor > buildType。常见坑：写了 `applicationIdSuffix` 导致同渠道包与应用商店包包名不同，无法覆盖升级；或者 release 开了 minify 但没保留某些反射用类，导致运行时崩溃。

**ABI 与体积**：release 时通常只打包需要的 ABI（如只打 arm64-v8a），体积能降一大截，但要注意如果设备是 armeabi-v7a 就装不上。

对 React Native 这类跨平台项目，JS 侧的 bundle 在构建时被打进 assets，所以「改了 JS 行为但 App 没变」往往是因为打包产物没更新。

## 例子
- 同一份代码，debug 包能装、release 包装上后启动就闪退 | 大概率是 R8 压缩或混淆导致的：release 开了 minify，而某些类靠反射或字符串拼装被引用，重命名后找不到。解法是加 keep 规则，或在 release 也保留 mapping 便于定位

## 资源
- Android 构建流程官方文档 | https://developer.android.com/build | 编译、打包、签名的官方说明
- Gradle 与 Android 插件文档 | https://docs.gradle.org/current/userguide/android_plugin.html | 构建变体与依赖解析

## 不同观点
- 工程共识 | 把签名密钥、mapping 文件、依赖锁文件一起纳入版本管理，是移动端最容易漏掉也最难补的三样东西
- 成本提示 | 本地完整构建一次 Android release 在普通机器上要几十分钟，CI 上用缓存与预热镜像能把时间压到可接受范围
