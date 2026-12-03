#!/usr/bin/env bash
#
# 在**本地磁盘**上构建 release APK。
#
# 为什么不用仓库根目录直接构建：/workspace 是 NFS 挂载，
# Android 构建会高频 stat 产物目录，单次 stat 4~5ms，累积成假死。
# 所以先把工程复制到本地盘，npm ci 装依赖，再跑 gradle。
#
# 用法：bash scripts/build-apk-local.sh
# 产物：/opt/build/v2/android/app/build/outputs/apk/release/app-release.apk
#      并复制到 /workspace/deliverable/

set -euo pipefail

SRC="${SRC:-/workspace/study-hub}"
BUILD_ROOT="${BUILD_ROOT:-/opt/build/v2}"
OUT_DIR="${OUT_DIR:-/workspace/deliverable}"

export JAVA_HOME="${JAVA_HOME:-/opt/jdk}"
export ANDROID_HOME="${ANDROID_HOME:-/opt/android}"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export PATH="$JAVA_HOME/bin:$PATH"
export GRADLE_USER_HOME="${GRADLE_USER_HOME:-/root/.gradle}"
export NODE_OPTIONS="--max-old-space-size=1024"

echo "==> 复制工程到本地盘 $BUILD_ROOT"
rm -rf "$BUILD_ROOT"
mkdir -p "$BUILD_ROOT"
tar -C "$SRC" -cf - \
  --exclude=./node_modules --exclude=./.git --exclude=./dist \
  --exclude=./shots --exclude=./shots-v2 --exclude='*.apk' \
  . | tar -C "$BUILD_ROOT" -xf -

cd "$BUILD_ROOT"

echo "==> npm ci（本地盘装依赖，比拷贝快一个数量级）"
npm ci --no-audit --no-fund

echo "==> 应用低内存构建参数"
cp scripts/android-low-memory.properties android/gradle.properties
echo "sdk.dir=$ANDROID_HOME" > android/local.properties

echo "==> 开始 assembleRelease"
cd android
./gradlew assembleRelease --no-daemon --init-script ../scripts/gradle-mirrors.init.gradle

APK="app/build/outputs/apk/release/app-release.apk"
if [ ! -f "$APK" ]; then
  echo "构建结束但没找到 $APK" >&2
  exit 1
fi

mkdir -p "$OUT_DIR"
cp "$APK" "$OUT_DIR/study-hub-v2.0.0-arm64-v8a.apk"

echo
echo "✅ 构建完成"
ls -lh "$OUT_DIR/study-hub-v2.0.0-arm64-v8a.apk"
echo "   sha256: $(sha256sum "$OUT_DIR/study-hub-v2.0.0-arm64-v8a.apk" | cut -d' ' -f1)"
