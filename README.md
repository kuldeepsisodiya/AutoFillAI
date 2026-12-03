<div align="center">

  <img src="icons/icon128.png" alt="AutoFillAI Logo" width="100" height="100" style="border-radius: 20px; box-shadow: 0 0 25px rgba(59, 130, 246, 0.35);" />

  # AutoFillAI
  ### Intelligent Form Autofill & AI Quiz Solver for Microsoft Edge, Brave & Chrome

  [![Manifest V3](https://img.shields.io/badge/Manifest-V3-3b82f6?style=for-the-badge&logo=googlechrome&logoColor=white)](https://developer.chrome.com/docs/extensions/mv3/intro/)
  [![Microsoft Edge](https://img.shields.io/badge/Microsoft%20Edge-Get%20from%20Edge%20Add--ons-0078d7?style=for-the-badge&logo=microsoftedge&logoColor=white)](https://microsoftedge.microsoft.com/addons/detail/autofillai/dkhpipkcibombmbepbjgkpidiehngakc)
  [![Apple Foundation Models](https://img.shields.io/badge/Apple%20Foundation%20Models-Default%20Preset-111114?style=for-the-badge&logo=apple&logoColor=white)](#-4-multi-provider-engine-flexibility)
  [![Privacy](https://img.shields.io/badge/Privacy-100%25%20Local-10b981?style=for-the-badge&logo=shield&logoColor=white)](PRIVACY.md)
  [![License](https://img.shields.io/badge/License-MIT-8b5cf6?style=for-the-badge)](LICENSE)

  <br />

  <img src="store_assets/promotional_banner.png" alt="AutoFillAI Banner" width="100%" style="border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);" />

</div>

<br />

---

## 📌 Overview

**AutoFillAI** is a high-speed, privacy-first browser extension designed to eliminate repetitive typing on online forms, surveys, and academic quizzes. Featuring a clean **Ink Dark** interface with bundled **Geist Sans** typography, AutoFillAI reads entire questions in full context, accurately identifies answers, and fills form elements on screen with a smooth sequential animation.

It supports **Mistral AI**, **Groq**, **Google Gemini**, **Apple Foundation Models** (on-device macOS `fm serve`), **Local Ollama**, and **one-click AI-generated provider imports** (such as DeepSeek, OpenRouter, Together, or vLLM) — each stored in its own isolated configuration slot.

---

## 📸 Interface Preview

<div align="center">

| Actions | AI Settings | Profile |
| :---: | :---: | :---: |
| <img src="store_assets/ui_actions.jpg" alt="Actions Tab" width="260" style="border-radius: 10px;" /> | <img src="store_assets/ui_ai_settings.jpg" alt="AI Settings Tab" width="260" style="border-radius: 10px;" /> | <img src="store_assets/ui_profile.png" alt="Profile Tab" width="260" style="border-radius: 10px;" /> |

</div>

---

## 🌟 Key Features

### ⚡ 1. Actions-First Workflow
Opens directly to the **Actions** tab for instant 1-click AI question solving, personal profile autofilling, or clearing/resetting form state without nested menus.

### ✨ 2. Copy AI Prompt & Import Any Provider
Add any OpenAI-compatible AI provider in seconds:
- Click **Copy AI Prompt** to copy a ready-made setup prompt for ChatGPT, Claude, or DeepSeek.
- Click **Import Provider** and paste the generated JSON (supports standard JSON as well as unquoted keys, single quotes, smart quotes, and trailing commas).
- **Isolated Provider Slots**: Each built-in and imported provider keeps its own independent Base URL, Model ID, and API Key list — importing or editing one provider never overwrites another or alters your custom solver prompt.
- Imported providers appear cleanly in the dropdown (`✨ DeepSeek`, etc.) and can be removed anytime with the inline **Delete** button.

### 🔄 3. Multi-Key Rotation & Auto Failover
Add multiple API keys (from different free accounts) separated by newlines or commas. If a key hits token or rate limits (HTTP 429 / quota exceeded), AutoFillAI automatically cycles to your backup key without interrupting your progress.

### 🌐 4. Multi-Provider Engine Flexibility

| Provider | Default Model | Endpoint / Mode | Auth |
| :--- | :--- | :--- | :--- |
| **Apple Foundation Models** *(Default)* | `system` | `http://127.0.0.1:1976/v1` (`fm serve`) | None (On-device macOS) |
| **Mistral AI** | `ministral-3b-2512` | `https://api.mistral.ai/v1` | API Key (1-click link) |
| **Groq** | `llama-3.1-8b-instant` | `https://api.groq.com/openai/v1` | API Key |
| **Google Gemini** | `gemini-2.5-flash` / `pro` | Google Generative Language API | API Key |
| **Local Ollama** | `qwen3:4b` | `http://localhost:11434/v1` | None (100% Offline) |
| **Custom / Imported** | User-defined | Any OpenAI-compatible `/v1` endpoint | Optional |

### 🤖 5. Context-Aware AI Solver
Submits all page questions together with a customizable solver prompt (pre-configured for Electronics & Communication Engineering / academic quizzes) and supports:
- Radio buttons (Single Choice)
- Checkboxes (Multiple Choice)
- Dropdowns & Selection lists
- Short-answer text fields & textareas
- Multi-frame / iframe forms via `webNavigation`

### 📋 6. Personal Profile Autofill
Save your Full Name, Enrollment/Roll Number, and unlimited custom fields (e.g., Email, Section, Department). AutoFillAI detects matching inputs across the page and fills them in one click — no API key required.

### 🔒 7. 100% Client-Side Privacy
Your credentials, API keys, and profile details stay strictly in your browser's local storage (`chrome.storage.local`). No external developer servers, telemetry, or analytics are used.

---

## 🛠️ Installation Guide

### Official Store Install (Recommended):
- **[Install AutoFillAI from Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/autofillai/dkhpipkcibombmbepbjgkpidiehngakc)** — 1-click install for Microsoft Edge.

### Microsoft Edge / Brave / Google Chrome (Unpacked):
1. Clone or download this repository:
   ```bash
   git clone https://github.com/kuldeepsisodiya/AutoFillAI.git
   ```
2. Open your browser's extensions page:
   - **Edge**: `edge://extensions/`
   - **Brave**: `brave://extensions/`
   - **Chrome**: `chrome://extensions/`
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the `Autofiller` folder.

---

## ⚙️ Quick Start & Configuration

1. **Open the Extension**: Click the AutoFillAI icon in your browser toolbar.
2. **Configure AI Settings**:
   - Select your preferred provider (default: **Apple Foundation Models** via `fm serve`, or choose **Mistral AI**, **Groq**, **Gemini**, or **Ollama**).
   - For local Apple Intelligence on macOS, run `fm serve` in Terminal (no API key required). For cloud providers, paste your API key(s) into the API key box (one per line for automatic backup failover).
   - *(Optional)* Use **Copy AI Prompt** → **Import Provider** to add DeepSeek, OpenRouter, or any custom provider.
3. **Configure Your Profile**:
   - In the **Profile** tab, enter your Full Name, Enrollment/Roll Number, and any custom fields.
4. **Test Locally or Solve Live Forms**:
   - You can test immediately by opening [`test_form.html`](test_form.html) in your browser, or navigate to any online quiz/form (e.g., Google Forms).
   - Click **Solve and autofill questions** or **Autofill profile**.

---

## 📁 Project Structure

```text
Autofiller/
├── manifest.json       # Manifest V3 configuration & permissions
├── background.js       # Service worker: API routing, key failover & diagnostics
├── content.js          # Page scanner, DOM extraction & sequential autofill
├── popup.html / .js    # Extension popup UI, isolated provider slots & JSON importer
├── popup.css           # Ink Dark design system & Geist Sans styling
├── rules.json          # declarativeNetRequest rules for local fm serve Origin header
├── fonts/              # Bundled Geist Sans (Regular, Medium, SemiBold)
├── icons/              # Extension icons (16, 48, 128)
├── store_assets/       # Promotional banner & UI screenshots
└── test_form.html      # Built-in test form for local & certification verification
```

---

## 🔒 Privacy & Security

- AutoFillAI runs **entirely inside your browser**.
- Your API keys and profile information are stored exclusively in `chrome.storage.local`.
- External requests are made **only** directly between your browser and the AI provider endpoint you configure.
- Read our full [Privacy Policy](PRIVACY.md).

---

## 👨‍💻 Author

Developed with ❤️ by **[Kuldeep Sisodiya](https://github.com/kuldeepsisodiya)**

If you found this project helpful, please consider giving it a ⭐ on GitHub!
