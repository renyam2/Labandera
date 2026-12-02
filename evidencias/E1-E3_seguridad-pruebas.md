# E1 · E2 · E3 — Seguridad, Pruebas, Rendimiento

## E1 — Seguridad y protección (✅)
- helmet (headers), rate-limit, JWT (7d), 2FA TOTP (otplib), validación de env
  al arranque, CORS restringido, variantes sharp con regex + extname whitelist.

**Evidencia:** `backend/src/index.ts`, `routes/uploadVariants.routes.ts`, `features/twofactor`.

```bash
curl -I https://labandera.lat/                    # helmet headers presentes
curl -I https://labandera.lat/sw.js               # headers CORS
curl -sI https://labandera.lat/wear-app.apk       # content-type apk
```

## E2 — Pruebas funcionales y de integración (✅)
**Backend: 39/39 · Frontend: 11/11** — 02 dic 2026.

```bash
# En PC (repo):
cd backend && pnpm test
cd frontend && pnpm test
```

## E3 — Rendimiento y estabilidad (🟡)
Prod `labandera.lat` (cable). Best run: **0.81** (cable, 02 dic 2026).

| Métrica | Valor | Objetivo |
|---|---|---|
| FCP | 1.6s | ≤ 2.5s ✅ |
| LCP | 4.8s (3.9–4.8s) | ≤ 2.5s ❌ estructural |
| CLS | 0.041 | ✅ |
| SI | 1.6s | ✅ |
| TBT | 110ms | ✅ |
| Overall | 0.81 | 🟢 |

Gap LCP: i3-5005U / 8 GB DDR3 / single-region / Cloudflare Tunnel — ver
`LIMITACIONES-INFRAESTRUCTURA.md`.

```bash
# En PC (repo) — screenshot actual:
npx --yes lighthouse https://labandera.lat --port=9343 --quiet --form-factor=mobile \
  --output=json --output-path=demo-captures/lighthouse-report.json
# Captura de hoy:
ls demo-captures/lighthouse-report.json
```
