<div align="center">

[![English](https://img.shields.io/badge/Language-English-1f6feb?style=for-the-badge)](README.md)
[![Türkçe](https://img.shields.io/badge/Dil-T%C3%BCrk%C3%A7e%20(TR)-e74c3c?style=for-the-badge)](README.tr.md)

# Personal Portfolio & Admin Template

**DESIGN IT. CUSTOMIZE IT. PUBLISH IT.**<br />
A modern, dark-themed personal portfolio template with an animated snowfall canvas, 7-language auto-detection, multi-platform background audio (MP3 / YouTube / Spotify / Built-in Ambient), and a live in-browser Admin Panel.

![Status: stable](https://img.shields.io/badge/status-stable-2ea44f?style=for-the-badge)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero%20Build%20Step-4f7cff?style=for-the-badge)
![License: MIT](https://img.shields.io/badge/License-MIT-e67e22?style=for-the-badge)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![i18n](https://img.shields.io/badge/i18n-7%20Languages-b74b4b)
[![Issues](https://img.shields.io/github/issues/seker1919/personal-portfolio-template?label=open%20issues&color=e67e22)](https://github.com/seker1919/personal-portfolio-template/issues)
[![Stars](https://img.shields.io/github/stars/seker1919/personal-portfolio-template?label=stars&color=f1c40f)](https://github.com/seker1919/personal-portfolio-template/stargazers)

[**✨ Features**](#-features) · [**🚀 Getting Started**](#-getting-started) · [**⚙️ Admin Panel**](#-admin-panel) · [**🌐 Multi-Language**](#-multi-language)

<br />

<img src="preview.png" alt="Personal Portfolio Full-Screen Preview" width="100%" />

</div>

A pure static HTML/CSS/JS personal website template — no framework, no bundler, and no backend server required. All edits made inside the Admin Panel persist cleanly in `localStorage`.

- ❄️ **Frame-rate independent snowfall** — delta-time normalized canvas snow (runs smoothly on 60 Hz, 144 Hz, and 180+ Hz displays) with an Admin toggle.
- 🎵 **Multi-source audio system** — supports built-in Web Audio ambient synth, direct `.mp3` links, YouTube links, or a docked Spotify mini-player with live **Test Audio** verification.
- 🌐 **7-language i18n + auto-detect** — Turkish (`TR`, primary), English (`EN`), German (`DE`), French (`FR`), Spanish (`ES`), Russian (`RU`), and Arabic (`AR` with RTL).
- 🖥️ **PC Setup & Upgrade History** — hardware specification cards with clickable category links plus a dedicated hardware upgrade timeline.
- 🔐 **Built-in Admin Panel** — edit profile, social links, section items (`+`, `✏️`, `↑`/`↓`, `Delete`), in-site contact inbox, media/snow settings, and change Admin PIN.

> [!NOTE]
> The default Admin PIN is **`1234`**. You can change it anytime from the **Security** tab inside the Admin Panel.

## 🚀 Getting Started

1. **Clone or download** this repository:
   ```bash
   git clone https://github.com/seker1919/personal-portfolio-template.git
   ```
2. **Open `index.html`** directly in your browser or serve it with any static server:
   ```bash
   python -m http.server 8765
   ```
3. *(Optional)* Drop your own `bg.mp4`, `bg.mp3`, or `avatar.png` into the root folder to override the default media.

## ✨ Features

<details>
<summary><b>📄 Pages & Navigation</b></summary>
<br />

- **Home:** Oval portrait frame, typewriter role animation, social links, and CTA button.
- **Services:** Clean responsive card grid.
- **Skills:** Animated proficiency progress bars.
- **Setup:** Hardware spec cards + Hardware Upgrade History timeline.
- **Experience:** Vertical timeline for projects and expertise.
- **Contact:** Social/Discord cards + in-site contact form that saves messages directly to the Admin inbox.

</details>

<details>
<summary><b>⚙️ Admin Panel</b></summary>
<br />

Click the **Lock** icon in the top-right header and enter PIN `1234`:

- **Profile:** Update name, typewriter roles, bio, Discord, location, and all social URLs (`Instagram`, `YouTube`, `X`, `GitHub`, `LinkedIn`).
- **Sections:** Filter by category (`Services`, `Skills`, `Setup`, `Experience`), add new items, edit existing items (`✏️`), reorder (`↑`/`↓`), or delete.
- **Media:** Switch between `Built-in Ambient`, `MP3 URL`, `YouTube`, or `Spotify`, click **Test Audio**, and toggle the **Snowfall Effect**.
- **Messages:** Read and manage messages submitted through the Contact form.
- **Security:** Update the Admin PIN with current-PIN verification.

</details>

<details>
<summary><b>🌐 Multi-Language (i18n)</b></summary>
<br />

- Automatically detects visitor timezone and browser language, falling back to **Turkish (`TR`)** as primary.
- Visitors can manually switch languages anytime via the top-right selector (`TR`, `EN`, `DE`, `FR`, `ES`, `RU`, `AR`).

</details>

> [!TIP]
> All sample data in `script.js` is generic placeholder content ready for you to customize via code or the Admin Panel.

---

<div align="center">

**Built as a clean, zero-dependency personal portfolio template** ✨

</div>
