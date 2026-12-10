<div align="center">

[![English](https://img.shields.io/badge/Language-English-1f6feb?style=for-the-badge)](README.md)
[![Türkçe](https://img.shields.io/badge/Dil-T%C3%BCrk%C3%A7e%20(TR)-e74c3c?style=for-the-badge)](README.tr.md)

# Kişisel Portfolyo & Admin Panel Şablonu

**TASARLA. ÖZELLEŞTİR. YAYINLA.**<br />
Koyu temalı, gerçekçi kar yağışı efektli, 7 dilde otomatik algılamalı, çoklu ses kaynağı destekli (MP3 / YouTube / Spotify / Yerleşik Ambient) ve tarayıcı içi Admin Panelli modern kişisel web şablonu.

![Status: stable](https://img.shields.io/badge/durum-stabil-2ea44f?style=for-the-badge)
![Zero Dependencies](https://img.shields.io/badge/Ba%C4%9F%C4%B1ml%C4%B1l%C4%B1k-S%C4%B1f%C4%B1r%20Kurulum-4f7cff?style=for-the-badge)
![License: MIT](https://img.shields.io/badge/Lisans-MIT-e67e22?style=for-the-badge)

[**✨ Özellikler**](#-özellikler) · [**🚀 Başlangıç**](#-başlangıç) · [**⚙️ Admin Paneli**](#-admin-paneli) · [**🌐 Çoklu Dil**](#-çoklu-dil)

<br />

<img src="preview.png" alt="Kişisel Portfolyo Tam Ekran Önizleme" width="100%" />

</div>

Herhangi bir framework veya backend gerektirmeyen saf HTML/CSS/JS kişisel web şablonu. Admin Paneli üzerinden yapılan tüm düzenlemeler tarayıcıdaki `localStorage` alanında saklanır.

- ❄️ **Yenileme hızından bağımsız kar yağışı** — 60 Hz, 144 Hz ve 180+ Hz monitörlerde aynı akıcı hızda çalışan kar efekti ve Admin Paneli'nden aç/kapat kontrolü.
- 🎵 **Çoklu ses kaynağı desteği** — Dahili ambient ses, doğrudan `.mp3` linki, YouTube linki veya Spotify mini oynatıcı desteği ve canlı **Sesi Test Et** butonu.
- 🌐 **7 dil desteği + konum algılama** — Ana dil Türkçe (`TR`) olmak üzere İngilizce, Almanca, Fransızca, İspanyolca, Rusça ve Arapça (`RTL`).
- 🖥️ **Sistem & Donanım Geçmişi** — Donanım kartları ve deneyimlenen/yenilenen donanım zaman çizelgesi.
- 🔐 **Gelişmiş Admin Paneli** — Profil, sosyal medya linkleri, kategorili bölüm ekleme/düzenleme/sıralama (`↑`/`↓`), site içi mesaj kutusu, medya ayarları ve Admin PIN değiştirme.

> [!NOTE]
> Varsayılan Admin PIN kodu **`1234`**'tür. Admin Paneli'ndeki **Şifre** sekmesinden istediğiniz zaman değiştirebilirsiniz.

## 🚀 Başlangıç

1. Depoyu klonlayın veya indirin:
   ```bash
   git clone https://github.com/seker1919/personal-portfolio-template.git
   ```
2. `index.html` dosyasını tarayıcıda açın veya yerel bir sunucu başlatın:
   ```bash
   python -m http.server 8765
   ```
3. *(İsteğe bağlı)* Kendi arka plan videonuzu (`bg.mp4`), müziğinizi (`bg.mp3`) veya portrenizi (`avatar.png`) ana klasöre koyarak varsayılanların yerine kullanabilirsiniz.
