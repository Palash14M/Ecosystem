<p align="center">
  <img src="Branding/Ecosystem.png" width="112" alt="Ecosystem icon">
</p>

<h1 align="center"><a href="https://github.com/Palash14M/Ecosystem">Ecosystem</a></h1>

<p align="center">
  <b>Connect your Android phone and Windows computer.</b><br>
  Move files, reply to messages and control either screen from the other device.<br>
  Pair on your local network. Choose which features you want to share.<br>
  <sub>Dark edition by Palash Goswami</sub>
</p>

<p align="center">
  <a href="https://github.com/Palash14M/Ecosystem/releases/download/v3.6.6-dark/Ecosystem.apk"><img src=".github/assets/buttons/get-android.png" width="210" alt="Download Ecosystem for Android"></a>
  <a href="https://github.com/Palash14M/Ecosystem/releases/download/v3.6.6-dark/Ecosystem-Windows-x64.zip"><img src=".github/assets/buttons/get-windows.png" width="210" alt="Download Ecosystem for Windows"></a>
  <br>
  <a href="#get-started"><img src=".github/assets/buttons/get-guides.png" width="426" alt="Installation and pairing guide"></a>
</p>

<p align="center">
  <sub>Personal test builds · Android 10+ · Windows x64 · <a href="https://github.com/Palash14M/Ecosystem/releases/tag/v3.6.6-dark">All downloads</a></sub>
</p>

<p align="center">
  <a href="https://github.com/Palash14M/Ecosystem/releases/download/v3.6.6-dark/Ecosystem.apk"><img src="Branding/download.svg" width="100%" alt="Scan to download Ecosystem.apk. This code downloads the app and does not pair a device."></a>
</p>

<p align="center">
  <a href="#features"><b>Features</b></a> ·
  <a href="#get-started"><b>Get started</b></a> ·
  <a href="#android"><b>Android</b></a> ·
  <a href="#windows"><b>Windows</b></a> ·
  <a href="FEATURES-ANDROID.md"><b>User guide</b></a> ·
  <a href="#troubleshooting"><b>Troubleshooting</b></a> ·
  <a href="CHECKSUMS.txt"><b>Checksums</b></a>
</p>

<p align="center">
  <img alt="Version 3.6.6" src="https://img.shields.io/badge/version-3.6.6-4b8bff">
  <img alt="Android 10+" src="https://img.shields.io/badge/Android-10%2B-3ddc84">
  <img alt="Windows x64" src="https://img.shields.io/badge/Windows-x64-0078d4">
  <img alt="License GPL 3.0" src="https://img.shields.io/badge/license-GPL--3.0-blue">
  <img alt="Downloads" src="https://img.shields.io/github/downloads/Palash14M/Ecosystem/total">
</p>

## What is Ecosystem?

Ecosystem links your phone and computer. Copy a photo on your phone and paste it on your computer, use the phone as a touchpad, or open a phone app beside your Windows apps. The available controls depend on the paired device and the permissions you grant.

<a id="get-started"></a>
## 🚀 Get started

### Android

1. Scan the download code above with your phone camera or [download Ecosystem.apk](https://github.com/Palash14M/Ecosystem/releases/download/v3.6.6-dark/Ecosystem.apk) directly (32.65 MB).
2. Open the downloaded file on your phone. Review Android’s installation prompt. This build uses a development signing key.
3. Open **Ecosystem → Connection**. USB debugging is optional for basic pairing.

### Windows

1. [Download the Windows x64 ZIP](https://github.com/Palash14M/Ecosystem/releases/download/v3.6.6-dark/Ecosystem-Windows-x64.zip) (193.48 MB). The portable build is unsigned.
2. Choose **Extract All** and open **Ecosystem.exe** inside the extracted folder. Keep the supporting files together.
3. Open **Connection** and put both devices on the same trusted Wi-Fi network.

### Pair your devices

Choose the nearby computer on your phone, or scan the **pairing QR code inside the Windows app**. Confirm the intended device on both screens. Start by copying a short line of text or transferring a test photo. Grant additional permissions only when you need them.

<a id="features"></a>
## ✨ Features

| Area | What you can do |
| --- | --- |
| Connection | Discover devices, pair, switch, reconnect and diagnose network problems. |
| Files and photos | Transfer folders, browse storage, back up albums and send recent photos with Flick. |
| Clipboard and handoff | Share text, images and screenshots. Continue a page or document on another screen. |
| Screens and apps | Mirror a phone, control a desktop and open supported apps in separate windows. |
| Remote controls | Use a touchpad, keyboard, air mouse or gamepad. Adjust volume or ring a connected device. |
| Communication | Handle calls and texts, view notifications and reply when the originating app allows it. |
| Camera and media | Use a supported phone camera on the computer, stream audio, control playback and send voice notes. |
| Home and widgets | Check device status, recent activity and shortcuts from the dark dashboard. |

<details>
<summary><b>📱 Android permissions and Redmi setup</b></summary>

For automatic reconnection, allow background operation if your phone restricts it. Android may require fresh consent for screen or audio capture. Advanced mouse, keyboard and app-window control can require wireless debugging and additional settings on Redmi devices. See the [full feature and permissions guide](FEATURES-ANDROID.md).

</details>

<details>
<summary><b>🖥 Platform availability</b></summary>

The downloads above are for Android phones and Windows x64. Other clients are included as source. This release does not provide tested builds for iOS, macOS, Linux or TV. Windows call audio, virtual displays and camera integration may require additional components. Physical Redmi pairing remains to be verified.

</details>

<a id="troubleshooting"></a>
## 🛠 Troubleshooting

- **No computer appears** — Check that both devices are on the same network and that guest Wi-Fi isolation is off. Try the in-app pairing code.
- **Android reports a signing conflict** — Preserve existing app data before making changes. An older installation signed by someone else cannot be updated in place.
- **Checking a download** — Compare its SHA-256 hash with [CHECKSUMS.txt](CHECKSUMS.txt). Use the [Ecosystem release page](https://github.com/Palash14M/Ecosystem/releases) for matching downloads.

## Source and license

Ecosystem is based on [TwinDesk 3.6.6](UPSTREAM.md). See the [edition notes](ECOSYSTEM.md), [GPL v3](LICENSE), [third-party notices](THIRD_PARTY_NOTICES) and [license texts](licenses). Upstream workflows are archived outside the active Actions folder.
