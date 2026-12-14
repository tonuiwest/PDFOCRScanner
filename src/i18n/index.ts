import { AppState, I18nManager } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import { reloadAppAsync } from 'expo';
import { en, Dict, StringKey } from './en';
import es from './es'; import pt from './pt'; import fr from './fr'; import de from './de'; import ru from './ru';
import tr from './tr'; import ar from './ar'; import hi from './hi'; import id from './id'; import vi from './vi';
import ja from './ja'; import ko from './ko'; import zh from './zh';
import it from './it'; import nl from './nl';
import p_af from './packs/af';
import p_am from './packs/am';
import p_az from './packs/az';
import p_be from './packs/be';
import p_bg from './packs/bg';
import p_bn from './packs/bn';
import p_bs from './packs/bs';
import p_ca from './packs/ca';
import p_cs from './packs/cs';
import p_cy from './packs/cy';
import p_da from './packs/da';
import p_el from './packs/el';
import p_et from './packs/et';
import p_eu from './packs/eu';
import p_fa from './packs/fa';
import p_fi from './packs/fi';
import p_fil from './packs/fil';
import p_ga from './packs/ga';
import p_gl from './packs/gl';
import p_gu from './packs/gu';
import p_ha from './packs/ha';
import p_he from './packs/he';
import p_hr from './packs/hr';
import p_hu from './packs/hu';
import p_hy from './packs/hy';
import p_ig from './packs/ig';
import p_is from './packs/is';
import p_jv from './packs/jv';
import p_ka from './packs/ka';
import p_kk from './packs/kk';
import p_kn from './packs/kn';
import p_ky from './packs/ky';
import p_lb from './packs/lb';
import p_lt from './packs/lt';
import p_lv from './packs/lv';
import p_mk from './packs/mk';
import p_ml from './packs/ml';
import p_mn from './packs/mn';
import p_mr from './packs/mr';
import p_ms from './packs/ms';
import p_mt from './packs/mt';
import p_nb from './packs/nb';
import p_ne from './packs/ne';
import p_pa from './packs/pa';
import p_pl from './packs/pl';
import p_ro from './packs/ro';
import p_rw from './packs/rw';
import p_sk from './packs/sk';
import p_sl from './packs/sl';
import p_so from './packs/so';
import p_sq from './packs/sq';
import p_sr from './packs/sr';
import p_sv from './packs/sv';
import p_sw from './packs/sw';
import p_ta from './packs/ta';
import p_te from './packs/te';
import p_tg from './packs/tg';
import p_th from './packs/th';
import p_tk from './packs/tk';
import p_uk from './packs/uk';
import p_ur from './packs/ur';
import p_uz from './packs/uz';
import p_xh from './packs/xh';
import p_yo from './packs/yo';
import p_zu from './packs/zu';

export const LANGUAGES = {
  en: { name: 'English', dict: {} as Dict },
  es: { name: 'Español', dict: es }, pt: { name: 'Português', dict: pt }, fr: { name: 'Français', dict: fr },
  de: { name: 'Deutsch', dict: de }, ru: { name: 'Русский', dict: ru }, tr: { name: 'Türkçe', dict: tr },
  ar: { name: 'العربية', dict: ar }, hi: { name: 'हिन्दी', dict: hi }, id: { name: 'Bahasa Indonesia', dict: id },
  vi: { name: 'Tiếng Việt', dict: vi }, ja: { name: '日本語', dict: ja }, ko: { name: '한국어', dict: ko }, zh: { name: '简体中文', dict: zh },
  it: { name: 'Italiano', dict: it }, nl: { name: 'Nederlands', dict: nl },
  af: { name: "Afrikaans", dict: p_af },
  am: { name: "አማርኛ", dict: p_am },
  az: { name: "Azərbaycan", dict: p_az },
  be: { name: "Беларуская", dict: p_be },
  bg: { name: "Български", dict: p_bg },
  bn: { name: "বাংলা", dict: p_bn },
  bs: { name: "Bosanski", dict: p_bs },
  ca: { name: "Català", dict: p_ca },
  cs: { name: "Čeština", dict: p_cs },
  cy: { name: "Cymraeg", dict: p_cy },
  da: { name: "Dansk", dict: p_da },
  el: { name: "Ελληνικά", dict: p_el },
  et: { name: "Eesti", dict: p_et },
  eu: { name: "Euskara", dict: p_eu },
  fa: { name: "فارسی", dict: p_fa },
  fi: { name: "Suomi", dict: p_fi },
  fil: { name: "Filipino", dict: p_fil },
  ga: { name: "Gaeilge", dict: p_ga },
  gl: { name: "Galego", dict: p_gl },
  gu: { name: "ગુજરાતી", dict: p_gu },
  ha: { name: "Hausa", dict: p_ha },
  he: { name: "עברית", dict: p_he },
  hr: { name: "Hrvatski", dict: p_hr },
  hu: { name: "Magyar", dict: p_hu },
  hy: { name: "Հայերեն", dict: p_hy },
  ig: { name: "Igbo", dict: p_ig },
  is: { name: "Íslenska", dict: p_is },
  jv: { name: "Basa Jawa", dict: p_jv },
  ka: { name: "ქართული", dict: p_ka },
  kk: { name: "Қазақ", dict: p_kk },
  kn: { name: "ಕನ್ನಡ", dict: p_kn },
  ky: { name: "Кыргызча", dict: p_ky },
  lb: { name: "Lëtzebuergesch", dict: p_lb },
  lt: { name: "Lietuvių", dict: p_lt },
  lv: { name: "Latviešu", dict: p_lv },
  mk: { name: "Македонски", dict: p_mk },
  ml: { name: "മലയാളം", dict: p_ml },
  mn: { name: "Монгол", dict: p_mn },
  mr: { name: "मराठी", dict: p_mr },
  ms: { name: "Bahasa Melayu", dict: p_ms },
  mt: { name: "Malti", dict: p_mt },
  nb: { name: "Norsk bokmål", dict: p_nb },
  ne: { name: "नेपाली", dict: p_ne },
  pa: { name: "ਪੰਜਾਬੀ", dict: p_pa },
  pl: { name: "Polski", dict: p_pl },
  ro: { name: "Română", dict: p_ro },
  rw: { name: "Kinyarwanda", dict: p_rw },
  sk: { name: "Slovenčina", dict: p_sk },
  sl: { name: "Slovenščina", dict: p_sl },
  so: { name: "Soomaali", dict: p_so },
  sq: { name: "Shqip", dict: p_sq },
  sr: { name: "Српски", dict: p_sr },
  sv: { name: "Svenska", dict: p_sv },
  sw: { name: "Kiswahili", dict: p_sw },
  ta: { name: "தமிழ்", dict: p_ta },
  te: { name: "తెలుగు", dict: p_te },
  tg: { name: "Тоҷикӣ", dict: p_tg },
  th: { name: "ไทย", dict: p_th },
  tk: { name: "Türkmen", dict: p_tk },
  uk: { name: "Українська", dict: p_uk },
  ur: { name: "اردو", dict: p_ur },
  uz: { name: "O'zbek", dict: p_uz },
  xh: { name: "isiXhosa", dict: p_xh },
  yo: { name: "Yorùbá", dict: p_yo },
  zu: { name: "isiZulu", dict: p_zu },
} as const;
export type LangCode = keyof typeof LANGUAGES;
export type LangSetting = LangCode | 'auto';

const RTL_LANGS: LangCode[] = ['ar', 'he', 'fa', 'ur'];
/** Scripts where letter-spacing/upper-casing looks wrong (non-Latin, non-Cyrillic/Greek). */
export const NO_CAPS_LANGS: string[] = ['ar', 'hi', 'ja', 'ko', 'zh', 'he', 'fa', 'ur', 'bn', 'ta', 'te', 'mr', 'gu', 'kn', 'ml', 'pa', 'th', 'ka', 'hy', 'am', 'ne'];
// Android still reports some legacy ISO codes.
const LEGACY: Record<string, string> = { iw: 'he', in: 'id', tl: 'fil', no: 'nb', nn: 'nb', ji: 'yi' };
const LANG_KEY = 'pref_language';

const deviceLocale = () => getLocales()[0];
const deviceLang = (): LangCode => {
  const raw = deviceLocale()?.languageCode ?? 'en';
  const code = LEGACY[raw] ?? raw;
  return (code in LANGUAGES ? code : 'en') as LangCode;
};

let current: LangCode = deviceLang();
let setting: LangSetting = 'auto';

/** Translate a key, filling {placeholders}. Falls back to English for missing keys. */
export function t(key: StringKey, vars?: Record<string, string | number>): string {
  let s = LANGUAGES[current].dict[key] ?? en[key];
  if (vars) for (const k in vars) s = s.split(`{${k}}`).join(String(vars[k]));
  return s;
}

export const getLanguage = () => current;
export const getLanguageSetting = () => setting;
/** BCP-47 tag for Intl/date formatting, e.g. "pt-BR". */
export const getLocaleTag = () => (setting === 'auto' ? deviceLocale()?.languageTag : current) ?? 'en';
/** Device region (ISO country), e.g. "US". */
export const getRegion = () => deviceLocale()?.regionCode ?? null;

/** Loads the saved language and makes layout direction match it. Call once before first render. */
export async function initI18n() {
  try {
    const saved = (await AsyncStorage.getItem(LANG_KEY)) as LangSetting | null;
    if (saved && (saved === 'auto' || saved in LANGUAGES)) setting = saved;
  } catch {}
  current = setting === 'auto' ? deviceLang() : setting;
  await syncDirection();
}

const DIRECTION_RELOAD_KEY = 'rtl_reload_target';

async function syncDirection() {
  const rtl = RTL_LANGS.includes(current);
  if (I18nManager.isRTL === rtl) return;
  I18nManager.allowRTL(rtl);
  I18nManager.forceRTL(rtl);
  // Direction changes only apply after a reload. Reload at most once per target direction,
  // so a device that refuses the change can never get stuck in a reload loop.
  const target = rtl ? 'rtl' : 'ltr';
  const attempted = await AsyncStorage.getItem(DIRECTION_RELOAD_KEY).catch(() => null);
  if (attempted === target) return;
  await AsyncStorage.setItem(DIRECTION_RELOAD_KEY, target).catch(() => {});
  await reloadAppAsync().catch(() => {});
}

/** Changes the app language and reloads so every screen picks it up. */
export async function setLanguageSetting(next: LangSetting) {
  setting = next;
  await AsyncStorage.setItem(LANG_KEY, next).catch(() => {});
  current = next === 'auto' ? deviceLang() : next;
  const rtl = RTL_LANGS.includes(current);
  I18nManager.allowRTL(rtl);
  I18nManager.forceRTL(rtl);
  await AsyncStorage.setItem(DIRECTION_RELOAD_KEY, rtl ? 'rtl' : 'ltr').catch(() => {});
  await reloadAppAsync().catch(() => {});
}

/** US, Canada and a few Latin American countries use Letter paper; everyone else uses A4. */
export const regionDefaultPageSize = (): 'A4' | 'Letter' =>
  ['US', 'CA', 'MX', 'PH', 'CL', 'CO', 'VE', 'GT', 'CR', 'PR'].includes(getRegion() ?? '') ? 'Letter' : 'A4';

// In "auto" mode, follow the device: if the system language changed while the app was in
// the background, reload so every screen re-renders in the new language.
AppState.addEventListener('change', (state) => {
  if (state === 'active' && setting === 'auto' && deviceLang() !== current) reloadAppAsync().catch(() => {});
});
