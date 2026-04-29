# seectrl — prototype

> **Samlet oversikt over alle seriene dine, på tvers av strømmetjenester.**

Interaktiv prototype for brukertesting av [seectrl](https://seectrl.app) — en del av ctrl-universet.

## 🔗 Live prototype

**[jojofos-maker.github.io/seectrl2](https://jojofos-maker.github.io/seectrl2/)**

Del denne lenken med testbrukere. Fremdriften lagres automatisk i nettleseren.

## Funksjoner i prototypen

- 📺 **63 serier** fra Netflix, HBO, Disney+, Apple TV+, Prime, NRK, Viaplay og TV 2 Play
- ✅ Marker episoder som sett (trykk på et episodenummer)
- ⭐ Vurder serier med stjerner (1–5)
- 🔍 Søk og legg til serier fra katalogen
- 📅 Kalender med kommende episoder
- 📊 Statistikk over total seetid
- 🔀 Sortering (A–Å, fremgang, rating, år, plattform m.m.)
- 🎯 Filtrering per strømmetjeneste
- 👆 Swipe for å fjerne serier (touch)
- 💾 Fremdrift lagres automatisk i nettleseren (localStorage)

## Lokal utvikling

```bash
npm install
npm run dev
```

## Deploy

Push til `main` → GitHub Actions bygger og deployer automatisk til GitHub Pages.

### Første gang — aktiver Pages:

1. Gå til **Settings → Pages** i repoet
2. Under **Source**, velg **GitHub Actions**
3. Push kode til `main`

---

*seectrl · ctrl-universet · v4.0 · brukertesting*
