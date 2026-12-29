// Ajustes del iPhone: permisos en español, privacidad, solo vertical, version. Se puede correr muchas veces.   node ios_prepara.mjs [numero de armado]
import fs from 'fs'; const A = 'ios/App/App/', P = A + 'Info.plist', X = 'ios/App/App.xcodeproj/project.pbxproj', n = process.argv[2] || '1', V = JSON.parse(fs.readFileSync('package.json')).version;
let s = fs.readFileSync(P, 'utf8').replace(/\r/g, ''); const pon = (k, v) => { s = s.replace(new RegExp('\\t<key>' + k.replace(/[~.]/g, '\\$&') + '</key>\\n\\s*(<string>[^<]*</string>|<true/>|<false/>|<array>[\\s\\S]*?</array>)\\n'), ''); s = s.replace(/<\/dict>\n<\/plist>/, '\t<key>' + k + '</key>\n\t' + v + '\n</dict>\n</plist>'); }, T = t => '<string>' + t + '</string>', L = a => '<array>' + a.map(T).join('') + '</array>';
pon('CFBundleDevelopmentRegion', T('es')); pon('CFBundleLocalizations', L(['es', 'en'])); pon('CFBundleDisplayName', T('Academia EAE'));
pon('NSCameraUsageDescription', T('Para tomar la foto de tu práctica, de tu perfil o de algo que quieras preguntarle a Lina.'));
pon('NSPhotoLibraryUsageDescription', T('Para escoger la foto de tu práctica, de tu perfil o de algo que quieras preguntarle a Lina.'));
pon('NSPhotoLibraryAddUsageDescription', T('Para guardar en tus fotos la tarjeta o el certificado que ganaste.'));
pon('NSMicrophoneUsageDescription', T('Para hablar con Lina y practicar tu inglés. Solo te escucha cuando tocas el botón.'));
pon('NSMotionUsageDescription', T('Para usar tu teléfono como nivel y medir el ángulo de un tubo.'));
pon('ITSAppUsesNonExemptEncryption', '<false/>'); pon('UIRequiredDeviceCapabilities', L(['arm64'])); pon('UISupportedInterfaceOrientations', L(['UIInterfaceOrientationPortrait'])); pon('UISupportedInterfaceOrientations~ipad', L(['UIInterfaceOrientationPortrait', 'UIInterfaceOrientationPortraitUpsideDown', 'UIInterfaceOrientationLandscapeLeft', 'UIInterfaceOrientationLandscapeRight']));
fs.writeFileSync(P, s);
/* privacidad: lo mismo que se declara en la tienda. Nada se usa para seguir a la persona ni para publicidad */
const dato = (t, link = true) => `<dict><key>NSPrivacyCollectedDataType</key><string>NSPrivacyCollectedDataType${t}</string><key>NSPrivacyCollectedDataTypeLinked</key><${link}/><key>NSPrivacyCollectedDataTypeTracking</key><false/><key>NSPrivacyCollectedDataTypePurposes</key><array><string>NSPrivacyCollectedDataTypePurposeAppFunctionality</string></array></dict>`;
const api = (t, r) => `<dict><key>NSPrivacyAccessedAPIType</key><string>NSPrivacyAccessedAPICategory${t}</string><key>NSPrivacyAccessedAPITypeReasons</key><array><string>${r}</string></array></dict>`;
fs.writeFileSync(A + 'PrivacyInfo.xcprivacy', `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0"><dict><key>NSPrivacyTracking</key><false/><key>NSPrivacyTrackingDomains</key><array/><key>NSPrivacyCollectedDataTypes</key><array>${['Name', 'EmailAddress', 'PhoneNumber', 'PhotosorVideos', 'AudioData', 'OtherUserContent', 'UserID', 'ProductInteraction'].map(t => dato(t)).join('')}</array><key>NSPrivacyAccessedAPITypes</key><array>${api('UserDefaults', 'CA92.1')}${api('FileTimestamp', 'C617.1')}</array></dict></plist>\n`);
let x = fs.readFileSync(X, 'utf8').replace(/\r/g, '');
if (!x.includes('PrivacyInfo.xcprivacy')) {
  x = x.replace('/* Begin PBXBuildFile section */\n', m => m + '\t\tEAE000000000000000000001 /* PrivacyInfo.xcprivacy in Resources */ = {isa = PBXBuildFile; fileRef = EAE000000000000000000002 /* PrivacyInfo.xcprivacy */; };\n')
    .replace('/* Begin PBXFileReference section */\n', m => m + '\t\tEAE000000000000000000002 /* PrivacyInfo.xcprivacy */ = {isa = PBXFileReference; lastKnownFileType = text.xml; path = PrivacyInfo.xcprivacy; sourceTree = "<group>"; };\n')
    .replace(/(\t+)([0-9A-F]{24} \/\* App\.swift \*\/,\n)/, '$1EAE000000000000000000002 /* PrivacyInfo.xcprivacy */,\n$1$2').replace(/(\t+)([0-9A-F]{24} \/\* config\.xml in Resources \*\/,\n)/, '$1EAE000000000000000000001 /* PrivacyInfo.xcprivacy in Resources */,\n$1$2');
  if (x.split('PrivacyInfo.xcprivacy').length < 6) throw new Error('no se pudo agregar la privacidad al proyecto');
}
x = x.replace(/MARKETING_VERSION = [^;]+;/g, 'MARKETING_VERSION = ' + V + ';').replace(/CURRENT_PROJECT_VERSION = [^;]+;/g, 'CURRENT_PROJECT_VERSION = ' + n + ';').replace(/TARGETED_DEVICE_FAMILY = "1,2";/g, 'TARGETED_DEVICE_FAMILY = "1";');
fs.writeFileSync(X, x); console.log('iPhone listo: version ' + V + ' (' + n + ')');
