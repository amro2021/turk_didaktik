<p align="center"><img src="assets/logo.svg" width="120" alt="Turk Didaktik logo"></p>

# Turk Didaktik

by [Amr Abdelbari](https://amrabdelbari.github.io)

Learn Turkish with 4,005 everyday words (A1 to B2), sound for every word and example, usage notes, related words, and a suffix builder that adds endings with the correct vowel harmony and reads the result aloud.

**Live:** https://amro2021.github.io/turk_didaktik/

| Version | App | Word book | Grammar map |
|---|---|---|---|
| English | [en/](en/) | [PDF](downloads/Turk_Didaktik_4000_Words_EN.pdf) | [PDF](downloads/Turk_Didaktik_Grammar_EN.pdf) |
| العربية | [ar/](ar/) | [PDF](downloads/Turk_Didaktik_4000_Words_AR.pdf) | [PDF](downloads/Turk_Didaktik_Grammar_AR.pdf) |

**Grammar practice:** [practice/](practice/) – 666 questions following the grammar book (§1–42), rule questions and real sentences, easy → hard, with an explanation for the right answer and for every wrong option. Printable version: [practice book PDF](downloads/Turk_Didaktik_Grammar_Practice.pdf). Also: [tenses map and tables PDF](downloads/Turk_Didaktik_Tenses_Map.pdf).

## Install on Android
Open the live link in Chrome → ⋮ → **Add to Home screen**. It works offline after the first visit.
Sound uses the phone's Turkish text-to-speech voice (Settings → Languages → Text-to-speech → Google → Turkish).

## Structure
- `index.html` – landing page
- `en/`, `ar/` – the two apps (`index.html` + `words.json`)
- `practice/` – grammar practice page (`index.html` + `questions.json`)
- `downloads/` – printable PDFs
- `assets/` – logo and icons
- `sw.js`, `manifest.webmanifest` – offline support and home-screen install

Word data format (`words.json`): `[turkish, meaning, other meanings, example, example translation, type, part, day, topic, note]`.

## Author
Created by **Amr Abdelbari** (عمرو عبد الباري) · [amrabdelbari.github.io](https://amrabdelbari.github.io)
