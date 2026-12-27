# MedTarget Web

Cross-device, cross-OS responsive web version of **MedTarget** — works on iOS Safari, Android Chrome, Windows, macOS, Linux, tablets, and desktops with zero build step and zero external dependencies.

## Features
- **3 Languages with Live RTL/LTR Switching:** English, Arabic (العربية), and Sorani Kurdish (کوردی سۆرانی) — each individually togglable.
- **2 Currencies (USD & IQD):** Individually togglable, display mode (`USD`, `IQD`, or `Both`), editable exchange rate, and Arabic/Kurdish digit normalization.
- **Per-Item Quantity Targets:** Create 3-month quarters (or custom durations), add medicines & medical devices, log doctor deliveries across all 18 Iraqi governorates, and track exact remaining units & pace.
- **100% Offline & Local Persistence:** Data saves automatically to `localStorage`, with one-click **JSON Export / Import** backup and **Reset Demo Data / Clear All Data** pitch tools.
- **Light & Dark Mode:** Follows OS preference by default, with manual override (`System` / `Light` / `Dark`) in Settings.

## How to Open

### 1. Directly on any computer (no server needed)
Double-click `index.html` to open it in Chrome, Safari, Edge, or Firefox.

### 2. On phones / iPads / other devices on the same Wi-Fi
```bash
cd /home/meer/Desktop/polo/medtarget-web
python3 -m http.server 8080
```
Then open `http://<YOUR-LAPTOP-IP>:8080` on any phone, tablet, or laptop on your Wi-Fi.

### 3. Host publicly as an installable PWA (free)
Upload the `medtarget-web` folder to **Netlify Drop**, **Cloudflare Pages**, **Vercel**, or **GitHub Pages**. Once served over HTTPS, any iOS/Android/desktop browser can **Install / Add to Home Screen** and use it completely offline.
