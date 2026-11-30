#!/usr/bin/env bash
#
# 一条命令打出可安装的 release APK。
#
# 用法：
#   bash scripts/build-apk.sh
#
# 依赖：JDK 17、Android SDK（platforms;android-36 + build-tools;35.0.0/36.0.0 + NDK + CMake）
#   - ANDROID_HOME / ANDROID_SDK_ROOT 环境变量，或 android/local.properties 里的 sdk.dir
#   - JAVA_HOME 指向 JDK 17
#
# 产物：android/app/build/outputs/apk/release/app-release.apk
#
# 这个脚本会自动应用低内存构建参数（scripts/android-low-memory.properties），
# 原始的 android/gradle.properties 会被备份成 android/gradle.properties.bak。

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "==> 检查环境"
if ! command -v java > /dev/null 2>&1 && [ -z "${JAVA_HOME:-}" ]; then
  echo "找不到 java，请设置 JAVA_HOME 指向 JDK 17" >&2
  exit 1
fi

SDK_DIR="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}"
if [ -z "$SDK_DIR" ] && [ -f android/local.properties ]; then
  SDK_DIR="$(sed -n 's/^sdk\.dir=//p' android/local.properties | head -1)"
fi
if [ -z "$SDK_DIR" ] || [ ! -d "$SDK_DIR" ]; then
  echo "找不到 Android SDK，请设置 ANDROID_HOME 或 android/local.properties" >&2
  exit 1
fi
export ANDROID_HOME="$SDK_DIR"
export ANDROID_SDK_ROOT="$SDK_DIR"
echo "    Android SDK: $SDK_DIR"

if [ ! -d android ]; then
  echo "==> 生成原生工程（expo prebuild）"
  npx expo prebuild --platform android --no-install
else
  echo "==> 原生工程已存在，跳过 prebuild"
fi

echo "==> 应用低内存构建参数"
if [ ! -f android/gradle.properties.bak ]; then
  cp android/gradle.properties android/gradle.properties.bak
fi
cp scripts/android-low-memory.properties android/gradle.properties

if [ ! -f android/local.properties ]; then
  echo "sdk.dir=$SDK_DIR" > android/local.properties
fi

echo "==> 开始构建 release APK（arm64-v8a）"
cd android
./gradlew assembleRelease --no-daemon --init-script ../scripts/gradle-mirrors.init.gradle

APK="app/build/outputs/apk/release/app-release.apk"
if [ ! -f "$APK" ]; then
  echo "构建结束但没找到 $APK" >&2
  exit 1
fi

echo
echo "✅ 构建完成"
ls -lh "$APK"
echo "   校验和: $(sha256sum "$APK" | cut -d' ' -f1)"
echo "   把这个文件传到手机点击安装即可（需允许安装未知来源应用）。"
