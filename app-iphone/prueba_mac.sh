#!/bin/bash
# corre en la Mac de GitHub: arma la app de prueba, la abre en el iPhone simulado, espera la autoprueba y toma fotos
set -o pipefail; mkdir -p salida; exec > >(tee salida/registro.txt) 2>&1
xcodebuild -version; export PRUEBA=1; A=com.elaprendizelectrico.academia
npm ci --no-audit --no-fund >/dev/null 2>&1 && node arma.mjs && npx cap sync ios >/dev/null && node ios_prepara.mjs "${GITHUB_RUN_NUMBER:-1}" || { echo "FALLO preparar"; exit 1; }
xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Debug -sdk iphonesimulator -destination 'generic/platform=iOS Simulator' -derivedDataPath build CODE_SIGNING_ALLOWED=NO build > salida/xcode.txt 2>&1 || { grep -E "error:|FAILED" salida/xcode.txt | head -40; echo "FALLO xcode"; exit 1; }
grep -E "warning: .*(App/App/|deprecated)" salida/xcode.txt | sort -u | head; APP=$(find build/Build/Products -name "*.app" -maxdepth 3 | head -1); echo "app: $(du -sh "$APP" | cut -f1)"
ID=$(xcrun simctl list devices available | grep -E "iPhone 1[67] Pro Max|iPhone 1[67] Pro|iPhone 1[67]" | head -1 | grep -oE "[0-9A-F-]{36}"); xcrun simctl boot "$ID"; xcrun simctl bootstatus "$ID" -b | tail -1; xcrun simctl install "$ID" "$APP"; xcrun simctl launch "$ID" $A
D=$(xcrun simctl get_app_container "$ID" $A data); L=""; n=0
for i in $(seq 70); do sleep 4; P=$(plutil -extract paso raw -o - "$D/Documents/prueba.json" 2>/dev/null || python3 -c "import json;print(json.load(open('$D/Documents/prueba.json')).get('paso',''))" 2>/dev/null); K="$P"
  if [ "$K" != "$L" ] || [ $((i % 6)) = 0 ]; then n=$((n+1)); f=salida/f$(printf %02d $n).png; xcrun simctl io "$ID" screenshot "$f" >/dev/null 2>&1; sips -Z 1100 "$f" >/dev/null; L="$K"; fi
  grep -q '"fin"' "$D/Documents/prueba.json" 2>/dev/null && { sleep 2; xcrun simctl io "$ID" screenshot salida/final.png >/dev/null 2>&1; sips -Z 1100 salida/final.png >/dev/null; break; }; done
cp "$D/Documents/prueba.json" salida/ 2>/dev/null && cat salida/prueba.json || { echo "sin autoprueba"; ls -R "$D/Documents" | head; }
xcrun simctl spawn "$ID" launchctl list | grep -qi elaprendiz && echo "SIGUE ABIERTA" || echo "SE CERRO"; exit 0
