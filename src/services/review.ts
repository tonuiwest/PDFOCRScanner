import AsyncStorage from '@react-native-async-storage/async-storage';
import * as StoreReview from 'expo-store-review';
import { adsManager } from './adsManager';

/**
 * Google Play In-App Review: the native star sheet pops over the app, the user taps the stars and
 * it closes by itself; the rating is posted to the Play Store without opening the store page.
 * Google decides whether the sheet is actually shown (it is quota-limited per user), and policy
 * forbids asking "do you like the app?" first, so we only pick a good moment and call it.
 */
const SAVES_KEY = 'review_saves';
const ASKED_AT_KEY = 'review_asked_at';
const FIRST_ASK_AFTER_SAVES = 2;
const REASK_DAYS = 30;

async function launch(): Promise<boolean> {
  try {
    if (!(await StoreReview.hasAction())) return false;
    adsManager.suppressAppOpen(60_000); // the sheet briefly backgrounds the activity
    await StoreReview.requestReview();
    adsManager.releaseAppOpen();
    return true;
  } catch {
    return false;
  }
}

/** Call after a successful save. Returns true if the review sheet was requested. */
export async function maybeAskForReview(): Promise<boolean> {
  try {
    const saves = (Number(await AsyncStorage.getItem(SAVES_KEY)) || 0) + 1;
    await AsyncStorage.setItem(SAVES_KEY, String(saves));
    if (saves < FIRST_ASK_AFTER_SAVES) return false;
    const askedAt = Number(await AsyncStorage.getItem(ASKED_AT_KEY)) || 0;
    if (Date.now() - askedAt < REASK_DAYS * 86_400_000) return false;
    const ok = await launch();
    if (ok) await AsyncStorage.setItem(ASKED_AT_KEY, String(Date.now()));
    return ok;
  } catch {
    return false;
  }
}

/** "Rate the app" in Settings. */
export const requestReviewNow = launch;
