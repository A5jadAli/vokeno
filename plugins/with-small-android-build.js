const { withDangerousMod, withGradleProperties } = require('expo/config-plugins');
const fs = require('node:fs');
const path = require('node:path');

// Reached only from native code by name, so R8 cannot see that they are used.
const KEEP = `
# with-small-android-build
-keep class org.webrtc.** { *; }
-keep class com.oney.WebRTCModule.** { *; }
`;

/** Shrinks the Android app: unused code and resources go, and the direct-download APK is compressed. */
module.exports = function withSmallAndroidBuild(config) {
  const properties = {
    // Shrinking runs out of room with the default 2 GB.
    'org.gradle.jvmargs': '-Xmx4096m -XX:MaxMetaspaceSize=1g',
    'android.enableMinifyInReleaseBuilds': 'true',
    'android.enableShrinkResourcesInReleaseBuilds': 'true',
    // Tables of a signature scheme nothing here uses.
    'android.packagingOptions.excludes': 'org/bouncycastle/pqc/**',
    // Google Play compresses native libraries for the download itself; an APK from a website is not
    // compressed by anyone else.
    'expo.useLegacyPackaging': String(process.env.EAS_BUILD_PROFILE === 'preview'),
  };
  config = withGradleProperties(config, (mod) => {
    mod.modResults = mod.modResults.filter(
      (item) => item.type !== 'property' || !(item.key in properties),
    );
    for (const [key, value] of Object.entries(properties))
      mod.modResults.push({ type: 'property', key, value });
    return mod;
  });
  return withDangerousMod(config, [
    'android',
    (mod) => {
      const file = path.join(mod.modRequest.platformProjectRoot, 'app/proguard-rules.pro');
      const rules = fs.readFileSync(file, 'utf8');
      if (!rules.includes('# with-small-android-build')) fs.writeFileSync(file, rules + KEEP);
      return mod;
    },
  ]);
};
