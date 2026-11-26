# Inkwell: audiobook + ebook app (Expo / React Native / TypeScript)
Owner: Sam. Style: terse, exact commands. Cosy dark theme (src/theme.ts: deep black, cream text, amber accent, Lora + Nunito). No placeholder buttons, no fake features.

## Setup
npm install && npx expo install --fix && npx expo prebuild && npx expo run:android   # dev build, NOT Expo Go
iOS needs a Mac or EAS Build.

## Status (NOTHING here has been run or tested yet; written without a device)
Implemented (untested): tabs + fonts + theme; SQLite schema (books, book_facts); local import (m4b/mp3/epub/pdf copied to documentDirectory/books);
library list; book details + manual metadata editor; first-launch genre picker; Discover (Open Library: picked for you, highest rated, categories);
"Did you know" fact card (Open Library + Wikipedia, cached); Real-Debrid (magnet/hoster link -> unrestrict -> download -> import); link classifier.
NOT implemented: audio player (use react-native-track-player), EPUB reader (epub.js in WebView), PDF reader (react-native-pdf), embedded metadata/cover
extraction, chapters, bookmarks, sleep timer, queue, themes (light/sepia), activity stats, OPDS, other debrid providers, background-session downloads, book-info screen from Discover (cards currently open Add Source).

## Next steps in order
1. Run it, fix compile errors. 2. Audio player + lock screen. 3. Metadata extraction on import. 4. EPUB/PDF reader. 5. OPDS provider. 6. Stats, polish.

## Rules
Debrid only resolves magnets/supported hoster links; it cannot scrape webpages. Keep sources behind a provider interface. Update this status section after every change.

## iOS install (free route, no paid Apple account)
- Build: push to GitHub (public repo = free macOS minutes; private repos burn 10x minutes), Actions tab -> "Build unsigned iOS IPA" -> Run workflow -> download artifact Inkwell-ipa.
- Install: Sideloadly (or AltStore) on PC/Mac with free Apple ID, iPhone connected, Developer Mode on. Re-sign every 7 days. Max 3 sideloaded apps.
- If the workflow fails: check scheme/workspace name is "Inkwell" (ios/ folder after prebuild) and fix the xcodebuild step. Workflow is untested.
