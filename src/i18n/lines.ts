import type { Dict, StringKey } from './en';

/**
 * Compact translations: one string per line, in exactly this key order.
 * A pack whose line count doesn't match is ignored (English fallback) — scripts/check-i18n.js verifies them.
 */
export const LINE_KEYS: StringKey[] = [
  'cancel', 'save', 'delete', 'back', 'rename', 'open', 'copy', 'continue', 'skip', 'later', 'notNow', 'discard',
  'unknownError', 'loadingAd', 'watchAd', 'watchNext', 'noAdTitle', 'noAdBody', 'noAdBodySaved', 'readingText',
  'readingTextProgress', 'noTextTitle', 'readTextFailed', 'shareFailed', 'text', 'documents', 'settings', 'extractText',
  'extractedText', 'letter',
  'justNow', 'minAgo', 'hAgo', 'yesterday', 'daysAgo', 'page1', 'pagesN', 'file1', 'filesN', 'defaultDocName',
  'goodMorning', 'goodAfternoon', 'goodEvening', 'autoEdge', 'scanDocument', 'heroSub', 'startScanning', 'photosToPdf',
  'recent', 'seeAll', 'noDocsTitle', 'noDocsHome', 'noTextPhoto',
  'premiumBanner', 'premiumActive', 'premiumActiveLeft', 'minLeft', 'watchNAds', 'continueProgress', 'watchedProgress',
  'premiumTitle', 'premiumBody', 'premiumProgressLine', 'premiumStepTitle', 'premiumStepBody', 'premiumUnlocked', 'premiumRow',
  'scanNewDocument', 'noDocsBody', 'scanADocument', 'searchPlaceholder', 'noMatch', 'sortNewest', 'sortOldest', 'sortName',
  'sortBy', 'moreOptions', 'sharePdf', 'viewText', 'renameDocument', 'renamed', 'deleteDocTitle', 'deleteDocBody',
  'docDeleted', 'noViewerTitle', 'noViewerBody', 'sharingUnavailable',
  'discardTitle', 'discardBody', 'keepEditing', 'pageLimitTitle', 'pageLimitBody', 'rotateFailed', 'deleteLastTitle',
  'deleteLastBody', 'hdTitle', 'hdBody', 'hdUnlocked', 'noTextPages', 'creatingPdf', 'pdfSaved', 'pdfFailed', 'moveEarlier',
  'rotate', 'deletePage', 'moveLater', 'scanMore', 'addPhotos', 'pageSize', 'quality', 'standard', 'saveText', 'saveTextHint',
  'savePdf', 'documentName',
  'copied', 'textSaved', 'saveEdits', 'noText', 'wordsChars', 'editHint', 'shareTxt',
  'scannerUnavailable', 'scannerStartFailed', 'photosFailed',
  'appearance', 'theme', 'light', 'dark', 'auto', 'accentColour', 'language', 'languageAuto', 'scanning', 'defaultPageSize',
  'textRecognition', 'ocrScript', 'onDevice', 'privacyChoices', 'storage', 'deleteAll', 'deleteAllTitle', 'deleteAllBody',
  'deleteAllConfirm', 'allDeleted', 'tipsTitle', 'tip1', 'tip2', 'tip3', 'tip4', 'about', 'rateApp', 'shareApp', 'version',
  'shareAppMessage', 'scriptLatin', 'scriptDevanagari', 'scriptChinese', 'scriptJapanese', 'scriptKorean',
  'accentOcean', 'accentViolet', 'accentTeal', 'accentForest', 'accentSunset', 'accentRose', 'accentGraphite',
];

export function fromLines(block: string): Dict {
  const lines = block.trim().split('\n').map((l) => l.trim());
  if (lines.length !== LINE_KEYS.length) return {};
  const d: Dict = {};
  LINE_KEYS.forEach((k, i) => { if (lines[i]) d[k] = lines[i]; });
  return d;
}
