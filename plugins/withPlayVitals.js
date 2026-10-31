/**
 * withPlayVitals — fixes Play Console "Android vitals" recommendations at prebuild time
 * without changing app behaviour.
 *  1. Edge-to-edge: strips deprecated statusBarColor / navigationBarColor from the app theme.
 *  2. Large screens: removes manifest orientation lock + marks activities resizeable;
 *     phones (<600dp) are still locked to portrait at runtime from MainActivity.
 *  3. R8: forces minify + resource shrinking and uses the *optimize* ProGuard defaults.
 */
const {
  withAndroidManifest,
  withAndroidStyles,
  withMainActivity,
  withAppBuildGradle,
  withGradleProperties,
} = require('@expo/config-plugins');

const DEPRECATED_THEME_ITEMS = [
  'android:statusBarColor',
  'android:navigationBarColor',
  'android:windowTranslucentStatus',
  'android:windowTranslucentNavigation',
];

function withEdgeToEdgeStyles(config) {
  return withAndroidStyles(config, (cfg) => {
    for (const style of cfg.modResults.resources.style ?? []) {
      if (style.item) style.item = style.item.filter((i) => !DEPRECATED_THEME_ITEMS.includes(i.$.name));
    }
    return cfg;
  });
}

function withLargeScreenManifest(config) {
  return withAndroidManifest(config, (cfg) => {
    const app = cfg.modResults.manifest.application?.[0];
    if (!app) return cfg;
    app.$['android:resizeableActivity'] = 'true';
    for (const activity of app.activity ?? []) {
      delete activity.$['android:screenOrientation'];
      activity.$['android:resizeableActivity'] = 'true';
    }
    // Library activities (ML Kit document scanner) are merged in from their own
    // manifests with a PORTRAIT lock; strip it during manifest merge.
    cfg.modResults.manifest.$['xmlns:tools'] = 'http://schemas.android.com/tools';
    const LIB_ACTIVITIES = [
      'com.google.mlkit.vision.documentscanner.internal.GmsDocumentScanningDelegateActivity',
    ];
    app.activity = app.activity ?? [];
    for (const name of LIB_ACTIVITIES) {
      let a = app.activity.find((x) => x.$['android:name'] === name);
      if (!a) { a = { $: { 'android:name': name } }; app.activity.push(a); }
      a.$['tools:node'] = 'merge';
      a.$['tools:remove'] = 'android:screenOrientation';
    }
    return cfg;
  });
}

const PHONE_LOCK_KT =
  '    // Portrait on phones only; tablets/foldables/ChromeOS may rotate & resize (Play large-screen requirement)\n' +
  '    if (resources.configuration.smallestScreenWidthDp < 600) {\n' +
  '      requestedOrientation = android.content.pm.ActivityInfo.SCREEN_ORIENTATION_PORTRAIT\n' +
  '    }\n';

function withPhonePortraitLock(config) {
  return withMainActivity(config, (cfg) => {
    let src = cfg.modResults.contents;
    if (cfg.modResults.language !== 'kt' || src.includes('smallestScreenWidthDp < 600')) return cfg;
    src = src.replace(/(super\.onCreate\([^)]*\)\s*\n)/, `$1${PHONE_LOCK_KT}`);
    cfg.modResults.contents = src;
    return cfg;
  });
}

function withR8(config) {
  config = withGradleProperties(config, (cfg) => {
    const set = (key, value) => {
      const existing = cfg.modResults.find((p) => p.type === 'property' && p.key === key);
      if (existing) existing.value = value;
      else cfg.modResults.push({ type: 'property', key, value });
    };
    set('android.enableMinifyInReleaseBuilds', 'true');
    set('android.enableProguardInReleaseBuilds', 'true');
    set('android.enableShrinkResourcesInReleaseBuilds', 'true');
    set('android.enableR8.fullMode', 'true');
    set('android.r8.optimizedResourceShrinking', 'true');
    return cfg;
  });
  return withAppBuildGradle(config, (cfg) => {
    cfg.modResults.contents = cfg.modResults.contents.replace(
      /getDefaultProguardFile\(["']proguard-android\.txt["']\)/g,
      'getDefaultProguardFile("proguard-android-optimize.txt")'
    );
    return cfg;
  });
}

module.exports = function withPlayVitals(config) {
  config = withEdgeToEdgeStyles(config);
  config = withLargeScreenManifest(config);
  config = withPhonePortraitLock(config);
  config = withR8(config);
  return config;
};
