# B1 · B2 — Arquitectura y Interfaz

## B1 — Arquitectura y componentes (✅)
Backend Express + Prisma (PostgreSQL) + JWT + helmet + rate-limit + TOTP 2FA en
`feat/2fa-foundation`. Frontend SPA Vite + React 18.3.1 + router 7 + Tailwind
4.1.12 + PWA autoUpdate. Servidor prod: PM2 + Ubuntu 26 LTS + Cloudflare Tunnel.

**Evidencia:** estructura en README; `backend/src` y `frontend/src/app` bien separados.

```bash
ls backend/src frontend/src/app
cat backend/src/index.ts
head -20 README.md
```

## B2 — Interfaz y experiencia de usuario (✅)
Sitio en prod (`labandera.lat`) — grid responsive de artículos, hero con
srcset/variants, skeleton loader, modo standalone PWA.

**Evidencia:** `demo-captures/home-desktop.png` (1366×900) y
`demo-captures/home-mobile.png` (412×823).

```bash
# En servidor/PC:
curl https://labandera.lat | grep -oE '<title>[^<]*</title>'
ls demo-captures/
```
