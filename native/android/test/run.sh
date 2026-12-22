#!/bin/bash
# Δοκιμή της Επιβίωσης 72+ (debug build) σε εικονικό κινητό. Καλείται από το android-survival-test.yml.
set -e
cd "$(dirname "$0")"; mkdir -p out
P=gr.barbaris.survival72
adb shell wm size 1080x1920; adb shell wm density 420
adb shell settings put global hide_error_dialogs 1
adb install -r ../build/outputs/apk/debug/survivalapp-debug.apk
for x in ACCESS_FINE_LOCATION ACCESS_COARSE_LOCATION CAMERA RECORD_AUDIO BLUETOOTH_SCAN BLUETOOTH_ADVERTISE BLUETOOTH_CONNECT; do adb shell pm grant $P android.permission.$x; done
adb shell settings put global sysui_demo_allowed 1
D="adb shell am broadcast -a com.android.systemui.demo -p com.android.systemui -e command"
$D enter >/dev/null; $D clock -e hhmm 0900 >/dev/null; $D battery -e level 100 -e plugged false >/dev/null; $D notifications -e visible false >/dev/null; $D network -e wifi show -e level 4 -e mobile hide >/dev/null
# ΧΩΡΙΣ internet: ανοίγει το αντίγραφο που είναι μέσα στην εφαρμογή (αυτό που δοκιμάζουμε), όχι το site
adb shell cmd connectivity airplane-mode enable; sleep 4
adb logcat -c
adb shell am start -W -n $P/.MainActivity
(while true; do adb emu geo fix 23.9300 37.8000 85 12 >/dev/null 2>&1; sleep 1; done) & GEO=$!
trap 'kill $GEO; adb logcat -d > out/logcat.txt' EXIT
node test.js
