# Nanosaur2 for Android

An Android app that runs the [Nanosaur2-670M](https://huggingface.co/well9472/Nanosaur2-670M)
illustration model **on the phone's own GPU**, offline after the first model download.

It bundles [Nanosaur2 Web](https://github.com/sm079/nanosaur2-web) by sm079 (MIT, see
`app/src/main/assets/web/LICENSE-nanosaur2-web.txt`), whose hand-written WebGPU kernels do all the
work, inside an Android WebView. The Kotlin side adds:

- a secure local origin for the bundled files (`WebViewAssetLoader`)
- **Save** → writes the PNG to `Pictures/Nanosaur2` in the gallery
- outside links open in the phone's browser; file picker for LoRAs
- the screen stays on while the app is open, so downloads and generation don't stop
- a clearer message when Hugging Face refuses a download (add a free read token)

Changes to the upstream web files: `index.html` loads `app/android-bridge.js`, and two messages in
`app/main.js` are reworded for phones.

## Get the APK

Every push to `main` builds the app with GitHub Actions and publishes `Nanosaur2.apk` to the
**latest** release.

## Requirements

- Android 12+ with an up-to-date **Android System WebView** (WebGPU)
- About 1.3 GB free for the 4-step model (Compressed), 0.7 GB more for the Normal model
- About 4 GB of graphics memory at 1024² (less for smaller canvases)
