#!/bin/bash
# corre en la Mac de GitHub: arma la app para el simulador, la abre y le toma fotos
set -o pipefail; mkdir -p salida; exec > >(tee salida/registro.txt) 2>&1
xcodebuild -version; node -v
npm ci --no-audit --no-fund && node arma.mjs && npx cap sync ios && node ios_prepara.mjs "${GITHUB_RUN_NUMBER:-1}" || { echo "FALLO preparar"; exit 1; }
xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Debug -sdk iphonesimulator -destination 'generic/platform=iOS Simulator' -derivedDataPath build CODE_SIGNING_ALLOWED=NO build > salida/xcode.txt 2>&1 || { grep -E "error:|FAILED" salida/xcode.txt | head -40; tail -30 salida/xcode.txt; echo "FALLO xcode"; exit 1; }
tail -2 salida/xcode.txt; APP=$(find build/Build/Products -name "*.app" -maxdepth 3 | head -1); echo "app: $APP $(du -sh "$APP" | cut -f1)"
ID=$(xcrun simctl list devices available | grep -E "iPhone 1[67] Pro Max|iPhone 1[67]" | head -1 | grep -oE "[0-9A-F-]{36}"); xcrun simctl list devices | grep "$ID"
xcrun simctl boot "$ID"; xcrun simctl bootstatus "$ID" -b | tail -1; xcrun simctl install "$ID" "$APP" && xcrun simctl launch --console-pty "$ID" com.elaprendizelectrico.academia > salida/consola.txt 2>&1 &
sleep 150; for s in 1 2 3; do xcrun simctl io "$ID" screenshot "salida/foto$s.png"; sleep 12; done
xcrun simctl listapps "$ID" | grep -A3 elaprendiz | head; xcrun simctl spawn "$ID" launchctl list | grep -i elaprendiz && echo "SIGUE ABIERTA" || echo "SE CERRO"
tail -40 salida/consola.txt; exit 0
