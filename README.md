# KLOK Works — Marketing Website v4

Complete, klaar-om-te-deployen marketing website met:
- ✅ Aanbreng-bonus pagina (`/aanbrengen.html`) — €1/u shifts + €100+/mnd vaste banen
- ✅ Vacatures pagina (`/vacatures.html`) — auto-publicatie via Supabase
- ✅ Nieuwe werkgevers hero (zwart/lime)
- ✅ Aanbreng-banner op homepage
- ✅ Aanbreng-sectie op werknemers pagina
- ✅ Aanbreng-tab in FAQ met belasting-uitleg
- ✅ Hoe het werkt pagina verwijderd
- ✅ Aanbrengen + Vacatures links in nav op alle pagina's

---

## 🚀 Deployen in 3 stappen

### Stap 1: Push naar GitHub
1. Open **GitHub Desktop**
2. Open je `klok-works/Klok.works` repo
3. **VERVANG ALLE BESTANDEN** in de root door de bestanden uit deze ZIP
4. Belangrijk: verwijder `hoe-het-werkt.html` uit de repo (zit niet meer in deze ZIP)
5. Commit message: `v4: aanbrengen + vacatures + nieuwe werkgevers hero`
6. **Commit to main** → **Push origin**

### Stap 2: Vercel deployt automatisch
Vercel detecteert de push en deployt binnen 30 seconden.

### Stap 3: Test live
- `klok.works` — homepage met aanbreng-banner
- `klok.works/aanbrengen.html` — uitleg pagina
- `klok.works/vacatures.html` — vacatures (toont demo-data tot Supabase verbonden)
- `klok.works/werkgevers.html` — nieuwe zwart-lime hero
- `klok.works/werknemers.html` — aanbreng-sectie tussen content
- `klok.works/faq.html` — klik op "Aanbrengen" tab

---

## 📁 Bestanden in deze ZIP

| Bestand | Status |
|---|---|
| `index.html` | Bijgewerkt (nav + aanbreng-banner) |
| `werkgevers.html` | Bijgewerkt (nieuwe hero + nav) |
| `werknemers.html` | Bijgewerkt (aanbreng-sectie + nav) |
| `vacatures.html` | 🆕 Nieuwe pagina met live Supabase data |
| `aanbrengen.html` | 🆕 Nieuwe complete uitleg pagina |
| `faq.html` | Bijgewerkt (aanbrengen-tab + belasting) |
| `over-ons.html` | Nav bijgewerkt |
| `contact.html` | Nav bijgewerkt |
| `aanmelden.html` | Nav bijgewerkt |
| `inloggen.html` | Nav bijgewerkt |
| `download.html` | Nav bijgewerkt |
| `styles.css` | Ongewijzigd |
| `script.js` | Ongewijzigd |
| ~~`hoe-het-werkt.html`~~ | **VERWIJDERD** — info verplaatst naar /aanbrengen en FAQ |

---

## 🔗 Vacatures-pagina: koppel je Supabase

Op dit moment toont `vacatures.html` demo-data (Bocca, Albert Heijn, etc.) met een gele "demo" banner. 

Om echte vacatures uit Supabase te tonen:
1. Open `vacatures.html` in editor
2. Zoek regel ~280: `const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE';`
3. Vervang met je echte keys uit **Supabase Dashboard → Settings → API**
4. Commit + push → demo-banner verdwijnt → echte vacatures verschijnen

**De `anon public key` is veilig om publiek te zetten** — Row Level Security in Supabase zorgt dat alleen `vacancies WHERE status='open'` zichtbaar zijn.

---

## 🎁 Auto-publicatie van vacatures

```
Werkgever plaatst vacature in app.klok.works
              ↓
   Direct in Supabase database
              ↓
   klok.works/vacatures.html toont 'm AUTOMATISCH
              ↓
        Bezoeker ziet 'm
```

Geen handmatige sync nodig. Beide kanten lezen/schrijven naar dezelfde Supabase tabel.

---

## 🆘 Hulp nodig?

Stuur Claude een screenshot van waar je vastloopt.

🚀 KLOK Works · Het werk regelt zichzelf
