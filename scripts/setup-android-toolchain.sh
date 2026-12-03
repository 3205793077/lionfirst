#!/usr/bin/env bash
#
# 准备 Android 离线构建环境（JDK 17 + Android SDK + NDK）。
#
# 为什么需要它：沙箱重置会清掉 /opt/jdk 与 /opt/android，
# 而 RN 0.88 的 release 构建要现场编译 Fabric / TurboModule 的 C++，
# 没有对应版本的 NDK 与 build-tools 直接编不过。
#
# 用法：bash scripts/setup-android-toolchain.sh

set -euo pipefail

JDK_HOME="${JDK_HOME:-/opt/jdk}"
ANDROID_HOME="${ANDROID_HOME:-/opt/android}"
CMDLINE_VERSION="11076708"   # commandlinetools-linux-11076708_latest.zip
NDK_VERSION="27.1.12297006"
BUILD_TOOLS="37.0.0"
PLATFORM="android-37.0"

echo "==> 1/4 JDK 17 (Amazon Corretto)"
if [ ! -x "$JDK_HOME/bin/javac" ]; then
  mkdir -p "$JDK_HOME"
  TMP_TGZ="/tmp/jdk17.tar.gz"
  curl -fsSL -o "$TMP_TGZ" "https://corretto.aws/downloads/latest/amazon-corretto-17-x64-linux-jdk.tar.gz"
  tar -xzf "$TMP_TGZ" -C "$JDK_HOME" --strip-components=1
  rm -f "$TMP_TGZ"
fi
"$JDK_HOME/bin/java" -version 2>&1 | head -2

echo "==> 2/4 Android commandline-tools"
if [ ! -x "$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager" ]; then
  mkdir -p "$ANDROID_HOME/cmdline-tools"
  TMP_ZIP="/tmp/cmdline-tools.zip"
  curl -fsSL -o "$TMP_ZIP" "https://dl.google.com/android/repository/commandlinetools-linux-${CMDLINE_VERSION}_latest.zip"
  rm -rf /tmp/cmdt && mkdir -p /tmp/cmdt
  unzip -q "$TMP_ZIP" -d /tmp/cmdt
  mv /tmp/cmdt/cmdline-tools "$ANDROID_HOME/cmdline-tools/latest"
  rm -rf /tmp/cmdt "$TMP_ZIP"
fi

export JAVA_HOME="$JDK_HOME"
export ANDROID_HOME="$ANDROID_HOME"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export PATH="$JDK_HOME/bin:$ANDROID_HOME/cmdline-tools/latest/bin:$PATH"

echo "==> 3/4 接受 license"
yes | sdkmanager --licenses > /dev/null 2>&1 || true

echo "==> 4/4 安装组件"
for pkg in "platform-tools" "platforms;$PLATFORM" "build-tools;$BUILD_TOOLS" "ndk;$NDK_VERSION" "cmake;3.22.1"; do
  echo "    - $pkg"
  sdkmanager "$pkg" > /dev/null 2>&1 || echo "    ! $pkg 安装失败（继续）"
done

echo
echo "✅ 工具链就绪"
echo "  JAVA_HOME=$JDK_HOME"
echo "  ANDROID_HOME=$ANDROID_HOME"
ls "$ANDROID_HOME" || true
ls "$ANDROID_HOME/ndk" || true
