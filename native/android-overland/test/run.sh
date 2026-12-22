#!/bin/bash
# Δοκιμή του Overland’s Habit (debug build) σε εικονικό κινητό. Καλείται από το android-overland.yml.
set -e
cd "$(dirname "$0")"; mkdir -p out
P=gr.barbaris.overland
adb shell wm size 1080x1920; adb shell wm density 420
adb install -r ../build/outputs/apk/debug/overlandapp-debug.apk
adb shell pm grant $P android.permission.ACCESS_FINE_LOCATION
adb shell pm grant $P android.permission.ACCESS_COARSE_LOCATION
adb shell pm grant $P android.permission.CAMERA
adb shell settings put global sysui_demo_allowed 1
D="adb shell am broadcast -a com.android.systemui.demo -p com.android.systemui -e command"
$D enter >/dev/null; $D clock -e hhmm 0900 >/dev/null; $D battery -e level 100 -e plugged false >/dev/null; $D notifications -e visible false >/dev/null; $D network -e wifi show -e level 4 -e mobile hide >/dev/null
# πρώτο άνοιγμα ΧΩΡΙΣ internet
adb shell cmd connectivity airplane-mode enable; sleep 4
adb logcat -c
adb shell am start -W -n $P/.MainActivity
(while true; do adb emu geo fix 20.9247 40.0897 1650 12 >/dev/null 2>&1; sleep 1; done) & GEO=$!
trap 'kill $GEO; adb logcat -d > out/logcat.txt' EXIT
node test.js
