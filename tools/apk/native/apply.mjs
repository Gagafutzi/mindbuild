#!/usr/bin/env node
/*
 * The app's own native code, put into the Android project Capacitor generates.
 *
 *   node native/apply.mjs [path/to/android]      (from tools/apk; default ./android)
 *
 * android/ is generated on every build and never checked in (see
 * tools/build-apk.sh), so what the app adds to it lives here and is laid over
 * it after `cap sync`: the listening service that keeps Syllogimous's Listen
 * mode playing with the screen off, the plugin the page reaches it through,
 * an activity that registers that plugin, and the manifest entries a
 * media-playback foreground service needs. Safe to run twice.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const android = path.resolve(process.argv[2] || path.join(here, "..", "android"));
const fail = msg => { console.error(`native/apply: ${msg}`); process.exit(1); };

/* The package is the appId (capacitor.config.ts); cap add puts the activity there. */
const pkg = path.join(android, "app", "src", "main", "java", "com", "gagafutzi", "mindbuild");
if (!fs.existsSync(path.join(pkg, "MainActivity.java")))
  fail(`no MainActivity.java in ${pkg}: has the appId or Capacitor's template changed?`);
for (const f of ["ListenService.java", "ListenServicePlugin.java", "MainActivity.java"])
  fs.copyFileSync(path.join(here, f), path.join(pkg, f));

const manifest = path.join(android, "app", "src", "main", "AndroidManifest.xml");
let xml = fs.readFileSync(manifest, "utf8");
if (!xml.includes('android:name=".ListenService"')) {
  if (!xml.includes("</application>") || !xml.includes("</manifest>"))
    fail("the manifest has no </application> or </manifest> to add to");
  xml = xml.replace("</application>",
    '    <!-- Syllogimous Listen: playing on with the screen off (native/ListenService.java). -->\n' +
    '        <service\n' +
    '            android:name=".ListenService"\n' +
    '            android:exported="false"\n' +
    '            android:foregroundServiceType="mediaPlayback" />\n' +
    '    </application>');
  xml = xml.replace("</manifest>",
    '    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />\n' +
    '    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK" />\n' +
    '    <uses-permission android:name="android.permission.WAKE_LOCK" />\n' +
    '    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />\n' +
    '</manifest>');
  fs.writeFileSync(manifest, xml);
}
console.log(`native/apply: listening service in ${path.relative(process.cwd(), android) || "."}`);
