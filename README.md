SINNER-Shop 2026 — Deployment & Custom Domain

Kurz: diese statische Seite liegt im Ordner; so bringst du sie mit deiner eigenen Domain live und sorgst dafür, dass sie "always online" ist.

1) Display name
- Die sichtbare Markenbezeichnung wurde auf "SINNER-Shop 2026" gesetzt (in `index.html`).

2) Domain-Name (Hinweis)
- Technisch gültige Domains können keine Leerzeichen enthalten. Vorschläge, aus denen du wählen kannst:
  - sinner-shop-2026.com
  - sinner-shop2026.de
  - sinner-shop.gg
- Kaufe die Domain bei einem Registrar (Namecheap, GoDaddy, IONOS, etc.).

3) Ein-Klick-Hosting (empfohlen: Netlify / Vercel / GitHub Pages)
- Netlify (empfohlen für einfache SSL + CDN):
  1. Erstelle ein kostenloses Konto auf https://app.netlify.com
  2. Neues Site > Drag & Drop deiner Ordner (oder verbinde das Repo)
  3. In den Site Settings > Domain Management > Add custom domain: trag deine gekaufte Domain ein
  4. Folge den DNS-Anweisungen von Netlify (CNAME oder A-Records beim Registrar setzen)
  5. Netlify stellt automatisch ein SSL-Zertifikat aus (Let's Encrypt)

- GitHub Pages (wenn du ein GitHub-Repo verwendest):
  1. Push das Projekt in ein GitHub-Repo
  2. In den Repo Settings > Pages > wähle Branch (z.B. `main`) und Root
  3. Für eine Custom Domain: lege eine Datei `CNAME` mit deinem Domain-Namen in das Repo (z.B. `sinner-shop-2026.com`)
  4. Setze beim Registrar den A-Record oder CNAME gemäß GitHub Pages Anleitung

4) Always-online & hohe Verfügbarkeit
- Verwende Netlify / Vercel: beide liefern Inhalte über ein CDN und sind sehr zuverlässig.
- Für DDoS-Schutz und höhere Verfügbarkeit: aktiviere Cloudflare vor deiner Domain (DNS Proxy + WAF + Always Online).
- Für Uptime-Monitoring: richte UptimeRobot oder Pingdom ein, um Benachrichtigungen bei Ausfall zu erhalten.

5) Schneller Test lokal
- Öffne `index.html` direkt im Browser, oder starte einen einfachen lokalen Server:

```bash
# Python 3
python -m http.server 8000
# dann im Browser: http://localhost:8000
```

6) Optional: automatische Weiterleitung beim Klick statt neuem Tab
- Aktuell öffnen die Invite-Links in einem neuen Tab (`target="_blank"`). Wenn du willst, kann ich Links so setzen, dass sie im selben Tab weiterleiten.

7) Nächstes Schritt-Angebot
- Wenn du mir den tatsächlich gekauften Domain-Namen gibst, schreibe ich die `CNAME`-Datei, setze die richtigen Meta-Tags (OpenGraph) und optimiere Favicons.
- Ich kann außerdem eine Datei `netlify.toml` oder `vercel.json` mit empfohlenen Einstellungen anlegen.

Wenn du möchtest, schreibe jetzt die Domain, die du kaufen willst (z.B. `sinner-shop-2026.com`) — dann erledige ich die `CNAME`-Einrichtung und passe Meta-Titel/OG-Bild an.