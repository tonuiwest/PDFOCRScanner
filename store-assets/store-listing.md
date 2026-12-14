# Google Play Store Listing — PDF OCR Scanner

## App name (max 30 characters)

**PDF Scanner: OCR Doc Scan** (25)

Alternatives to A/B test (Play Console → Store listing experiments):
- `PDF Scanner: Scan to PDF, OCR` (29)
- `Doc Scanner: PDF & Text OCR` (27)

> Google's metadata policy bans "free", "best", "#1", "top", emoji and ALL CAPS in the title. Using them gets the listing rejected or ranked down.

## Short description (max 80 characters)

**Scan documents to PDF, extract text with OCR and share files in seconds.** (72)

Alternatives:
- `Turn paper into clean PDFs. Auto-crop scanner + text recognition (OCR).` (71)
- `Fast document scanner: auto-crop, multi-page PDF, copy text from photos.` (72)

## Full description (max 4000 characters)

```
Turn your phone into a powerful PDF scanner. Scan documents, receipts, notes, IDs and books, convert photos to PDF, and copy text from any image with on-device OCR (text recognition) — all in a few taps.

📄 SMART DOCUMENT SCANNER
• Automatic edge detection and perspective crop
• Scan multi-page documents into one PDF
• Clean, sharp scans of papers, receipts, invoices, contracts, forms, whiteboards and class notes
• Add more pages anytime by scanning or importing photos

🔤 OCR – EXTRACT TEXT FROM IMAGES
• Copy text from documents, photos and screenshots
• Edit the recognized text, then copy or share it as a .txt file
• Works offline – text recognition runs privately on your device
• Save extracted text with your PDF and find it later with search

🖼️ PHOTOS TO PDF CONVERTER
• Convert one or many images from your gallery into a single PDF
• Choose A4 or Letter page size
• Standard or HD export quality

✏️ EASY PAGE EDITOR
• Rotate, reorder and delete pages
• Rename documents before saving

📂 ORGANIZE YOUR FILES
• All your PDFs in one place with clear PDF tags and thumbnails
• Search by file name or by the text inside your scans
• Sort by newest, oldest or name
• Open, rename, share or delete in one tap

📤 SHARE ANYWHERE
Send PDFs by email, WhatsApp, Telegram, Google Drive, Dropbox, print, or any app on your phone.

🎨 BEAUTIFUL & PERSONAL
• Light, dark and auto themes
• 7 accent colours to make the app yours
• Clean, modern design that's simple to use

🔒 PRIVATE BY DESIGN
Your documents stay on your device. No account or sign-up required.

PERFECT FOR
Students • Teachers • Office work • Small business • Freelancers • Accountants • Lawyers • Real estate • Travel documents • Receipts & expense reports • Homework • Bills & bank statements • Contracts & agreements

HOW IT WORKS
1. Tap Scan document and point your camera at the page
2. The scanner detects edges and crops automatically
3. Edit pages, choose size and quality, and tap Save PDF
4. Share it or copy the text – done!

Download PDF Scanner: OCR Doc Scan and go paperless today.
```

(about 2,100 characters, which leaves room to localise and add keywords later)

## Listing settings

| Field | Value |
|---|---|
| Category | **Productivity** (biggest scanner-app search traffic; "Business" is the alternative) |
| Tags (choose up to 5) | Document scanner, PDF, Productivity tools, Office, Note taking |
| Content rating | Everyone |
| Contains ads | **Yes** (required: the app shows ads) |
| Target audience | 18+ or 13+. **Do not** select under-13 (Families policy would restrict your ad formats) |
| Data safety | Declare: Device or other IDs (advertising ID, collected by AdMob for ads/analytics, shared with Google); App activity. Documents and photos stay on the device, so they are **not collected** |
| Privacy policy URL | **Required**: must mention AdMob/Google advertising ID and the UMP consent form |
| Website / email | Use a real support email; it improves trust and ranking |

## Graphics (already made in `store-assets/`)

- Icon: `icon-512.png` (shared across all localized listings)
- Feature graphic: `feature-graphic.png`
- Phone screenshots: `screenshot-1.png` … `screenshot-6.png`, uploaded in that order. The first 3 screenshots are what most users see, and they show the main features.

## Keywords to rank for

These are already worked naturally into the description. Google indexes the description; repeating keywords unnaturally is penalised.

Primary: `pdf scanner`, `document scanner`, `scan to pdf`, `ocr`, `image to text`, `photo to pdf`, `cam scanner`.
Secondary: `receipt scanner`, `text scanner`, `copy text from image`, `jpg to pdf`, `scan documents`, `pdf maker`, `notes scanner`.

## Visibility plan

1. **Localise the listing** (Play Console → Translations): Spanish, Portuguese (Brazil), Hindi, Indonesian, French, German, Arabic, Turkish, Russian, Vietnamese. Localised listings usually bring the biggest install increase for utility apps.
2. **Store listing experiments**: test the icon first (highest impact), then the first screenshot, then the short description. Run each test for at least 7 days.
3. **Ratings**: ask happy users to rate the app. An in-app review prompt after a user's 3rd saved PDF is the standard approach (I can add one with `expo-store-review`). Reply to every review within 48 hours.
4. **Quality signals**: keep crash rate under 1.09% and ANR rate under 0.47% (Android vitals). Above these, Google lowers your ranking.
5. **Release updates every 2–4 weeks**: frequent updates help ranking. Mention new features in "What's new".
6. **Early installs**: share the link in student, office and small-business groups. Early installs plus good ratings in the first 30 days strongly affect ranking.
7. **Paid installs (optional)**: Google App Campaigns with target CPI around $0.05–0.15 in Tier-3 countries (India, Indonesia, Brazil, Nigeria) for volume. Only scale up if ad revenue per user is higher than cost per install.

## Revenue setup checklist

- [ ] AdMob → Privacy & messaging: publish the **GDPR message** (EU traffic earns nothing without consent)
- [ ] Publish **app-ads.txt** on your developer website (unverified apps lose a lot of demand)
- [ ] Link AdMob to the Play app once it is live
- [ ] AdMob → Mediation: add Meta Audience Network, AppLovin, Unity and Liftoff with bidding. More ad networks competing for each impression typically raises revenue per thousand impressions noticeably
- [ ] Turn on **eCPM floors** (optimized) for interstitial and rewarded units
- [ ] Watch these numbers weekly: impressions per daily user, eCPM by country, day-1/day-7 retention. If day-1 retention drops below about 25%, reduce interstitial frequency. Retention is worth more than extra impressions

## What's new (first release)

```
• Brand-new modern design with dark mode and 7 colour themes
• Multi-page scanning with page editor (rotate, reorder, delete)
• Extract and edit text from scans (OCR)
• Search inside your documents
• HD export and A4 / Letter page sizes
• Faster, smaller and more stable
```

---

## v1.2.0 update: what to do in Play Console (ASO checklist)

**Release notes (en-US, ≤500 chars)**
```
• Rate us right inside the app: no store redirect
• Now in 81 languages
• Faster, lighter image loading and lower memory use
• Smoother ads and bug fixes
```

**Localized listings.** `listings.json` (14 locales, full text) + `listings-extra.json` (50 more locales, title + short description) = 64 Play locales. Paste each into Store presence → Main store listing → Manage translations → Add your own translations. Untranslated full descriptions fall back to English: tick "Google Translate" for those rather than leaving them blank.

**Keywords to keep in title/short/full description** (Play ranks on text, there is no keyword field):
pdf scanner, document scanner, scan to pdf, ocr, image to text, photo to pdf, camera scanner, receipt scanner, copy text from image, offline.
Use the main keyword 3–5 times in the full description; don't repeat it unnaturally (Play penalises keyword stuffing).

**Conversion levers, in priority order**
1. Ratings: the new in-app review fires after the 2nd saved PDF (the happy moment). Ratings ≥4.3 are the single biggest ranking + conversion factor.
2. Screenshots: first 3 carry ~80% of the decision. Use the benefit as a caption ("Scan → PDF in 2 taps", "Copy text from any photo", "Works offline · private"). Localize captions for the top 5 markets (es, pt-BR, hi, id, ar).
3. Feature graphic + a 15–30 s promo video showing scan → crop → PDF → share.
4. Store listing experiments: A/B test the icon first, then the title variants above. Run each for 7+ days.
5. Custom store listings per country for India, Indonesia, Brazil, Mexico (largest scanner-app markets).

**Android vitals.** Keep user-perceived crash rate <1.09% and ANR <0.47%; above those thresholds Play reduces visibility. The bitmap and R8 fixes in this release target the memory warnings in Play Console.

Realistic expectation: these steps raise ranking and install conversion; download volume then depends on ratings, retention and competition in the "PDF scanner" category, so no specific number can be promised.
