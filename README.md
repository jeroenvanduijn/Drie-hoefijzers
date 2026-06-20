# Kookstudio de Drie Hoefijzers — website

Een moderne, conversiegerichte one-page website voor Kookstudio de Drie Hoefijzers
in Heikant (Zeeuws-Vlaanderen). Gebouwd als snelle, statische site — geen build-stap,
geen database. Te hosten op vrijwel elke webhost (Vercel, Netlify, Cloudflare Pages,
of klassieke hosting).

## Wat zit erin

| Bestand | Doel |
|---|---|
| `index.html` | De volledige website (Nederlands) |
| `assets/css/styles.css` | Vormgeving en kleuren |
| `assets/js/main.js` | Mobiel menu, animaties, contactformulier |
| `robots.txt` | Vindbaarheid voor zoekmachines |

De pagina is opgebouwd uit secties: hero, voordelen, kookworkshops, groepen,
hoevelogie, "zo werkt het", over ons, reviews, sfeerimpressie en een
reserverings-/contactformulier.

## Lokaal bekijken

Open `index.html` in je browser. Klaar. Voor een echte lokale server:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Online zetten (Vercel)

1. Push deze map naar GitHub (al gedaan op branch `claude/drie-hoefijzers-redesign-sj1k56`).
2. Maak op [vercel.com](https://vercel.com) een nieuw project van deze repo.
3. Geen build-instellingen nodig — Vercel serveert de statische bestanden direct.
4. Koppel het domein `drie-hoefijzers.nl`.

## Belangrijk: nog even instellen

### 1. Eigen foto's plaatsen (sterk aanbevolen)
De site gebruikt nu **tijdelijke sfeerfoto's**. Vervang ze door eigen foto's van de
boerderij, de kookstudio en de gerechten voor maximale herkenbaarheid en vertrouwen.

Open `assets/css/styles.css` en pas bovenin de regels onder
`/* Replace these with your own photography */` aan. Zet je foto's bijvoorbeeld in
een map `assets/img/` en verwijs ernaar:

```css
--img-hero: url("assets/img/hero.jpg");
--img-workshop: url("assets/img/workshop.jpg");
```

### 2. Het contactformulier laten werken
Het reserveringsformulier is voorbereid op [Formspree](https://formspree.io) (gratis):

1. Maak een gratis Formspree-account en een nieuw formulier aan.
2. Kopieer het endpoint (bijv. `https://formspree.io/f/abcdefg`).
3. Open `index.html`, zoek `action="https://formspree.io/f/your-form-id"` en
   vervang `your-form-id` door jouw id.

Zolang dit niet is ingesteld, opent het formulier automatisch een e-mail naar
`driehoefijzers@zeelandnet.nl` — er gaat dus nooit een aanvraag verloren.

### 3. Tekst aanpassen
Alle teksten staan gewoon in `index.html`. Adres, telefoon en e-mail kun je daar
direct wijzigen (ook in de `topbar` en de `footer`).

## Bedrijfsgegevens (in de site verwerkt)

- **Adres:** Julianastraat 98, 4566 AJ Heikant
- **Telefoon:** 0114 — 37 05 55
- **E-mail:** driehoefijzers@zeelandnet.nl
