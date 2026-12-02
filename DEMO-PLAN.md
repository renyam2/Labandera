# Demostración del proyecto Labandera — plan F1/F2

> Plan para la demo con evaluador. No se ejecuta aquí — es secuencia humana.
> Fecha: 02 dic 2026 · Producción: `labandera.lat`

## Objetivos (F1 / F2)

- **F1 (Demo):** mostrar el sitio en prod (PC/laptop/celular), PWA en standalone, login 2FA, artículos, y la app del **smart watch standalone** (sin intermediario de teléfono).
- **F2 (Dominio):** explicar arquitectura, decisiones y rendimiento sin improvisar.

## Pre-run (5 min antes)

- [ ] `git log -1` — HEAD en `feat/2fa-foundation`
- [ ] `pm2 status` en el servidor — `labandera` processes running
- [ ] `curl` `https://labandera.lat/api/health`/`/api/articles` — 200
- [ ] Sitio visible desde PC/laptop/celular (PWA en standalone si hay celular disponible)
- [ ] Watch con la app standalone (sin teléfono intermediario)
- [ ] Navegador moderno + dispositivo con la PWA
- [ ] Lighthouse export disponible (`/tmp/lh-prod-*.json` o screenshot)

## Script F1 — Secuencia sugerida (15–20 min)

### 1. Sitio (5 min)
- [ ] Home en prod — banner, grid de artículos, hero con srcset/variants
- [ ] Abrir un artículo — imagen responsiva, skeleton loader
- [ ] Abrir en dispositivo (PC/laptop/celular) — mostrar PWA standalone si se instala

### 2. Funcionalidades (5 min)
- [ ] Navegar categorías / secciones
- [ ] `/login` — login sin 2FA (si el admin lo tiene activo)
- [ ] `/security` — TOTP: QR + validación de código

### 3. PWA (3 min)
- [ ] Instalada standalone (home screen)
- [ ] Offline — activar modo avión → el sitio sigue abriendo (app shell)
- [ ] `sw.js` / manifest accesibles

### 4. Rendimiento / pruebas (3 min)
- [ ] Mostrar `pnpm test` backend (39/39) + frontend (11/11) con terminal
- [ ] Lighthouse mobile prod (screenshot o `lh-prod-*.json`): FCP 1.6s, CLS ~0, SI 1.7s, LCP 3.9s (estructural)

### 5. Watch — standalone (5 min)
> El watch **no requiere un teléfono intermediario** — la app corre en el dispositivo.
- [ ] Watch con la app fitsync/watchcontrol instalada
- [ ] Navegación/notificación desde el watch a la web (si aplica)
- [ ] Demo de datos sincronizados del watch hacia el backend (fitsync)

## Script F2 — Dominio (explicación guiada)

- **Arquitectura (B1):** Express + Prisma + JWT backend en Node/PM2; SPA Vite + React 18 + Tailwind en frontend; PWA (manifest + SW, denylist `/api/`); Cloudflare Tunnel expone a internet (sin proxy local).
- **Seguridad (E1):** helmet, rate-limit, JWT (7d), 2FA TOTP (otplib), env validation; variantes de imagen con regex + extname whitelist (anti-traversal).
- **Decisiones clave:**
  - Hero eager + aspect-ratio (CLS)
  - Variantes on-the-fly con `sharp` + srcSet en el frontend (−79% bytes en hero)
  - Fuentes preconnect + stylesheet + preload
  - Build reproducible (pnpm lockfile)
- **Rendimiento (E3):** LCP estructural — i3-5005U / 8GB DDR3 / single-region; FCP/CLS/SI/TBT cumplen; el gap ≤2.5s queda documentado como limitación de hardware.
- **Watch standalone:** la app del watch no requiere un teléfono intermediario — corre en el dispositivo y sincroniza hacia el backend (fitsync/watchcontrol).
- **Por qué PWA:** standalone + offline app shell, sin app store.

## Respaldo si algo falla

- Si la demo se corta: mostrar terminal con `pnpm test` + capturas de prod
- Si el watch no está con el evaluador: presentarlo como "pendiente hardware" (D1–D5 ⚠️)
- Si la PWA no carga: mostrar `/sw.js` + manifest como evidencia

## Nota honesta al evaluador

- C1–C4, A/B/E1/E2/G1: listo y verificado en prod
- E3: overall 0.86 / FCP 1.6s / CLS ~0 / SI 1.6–2.5s / LCP 3.9–4.1s (no cumple ≤2.5s por infra)
- D1–D5 (watch): pendiente — no ejecutado con hardware real en esta demo
- F2 (dominance): este script es la explicación

---

*Documento vivo — ajustar en el día de la demo.*
