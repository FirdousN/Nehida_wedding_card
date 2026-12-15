Fonts Directory
===============

By default, index.html loads free open-source web fonts from Google Fonts:
- Amiri & Scheherazade New (Classical Arabic / Quranic Naskh typography)
- Cormorant Garamond (Editorial serif headings and body text)
- Great Vibes (Calligraphic script accents)
- Montserrat (Clean UI labels)

Graceful system fallbacks (including Arabic system fonts such as Geeza Pro and
Traditional Arabic) are declared in css/style.css so the invitation remains
legible even if offline.

If you prefer 100% self-hosted fonts for offline or restricted environments,
place your .woff2 font files in this folder and add @font-face rules at the
top of css/style.css using relative paths (e.g., ../assets/fonts/...).
