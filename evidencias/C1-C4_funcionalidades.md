# C1 · C2 · C3 · C4 — Funcionalidades, Organización, Responsivo, PWA

## C1 — Funcionalidades principales (✅)
- Gestión de artículos (CRUD) — endpoints en `backend/src/routes`.
- Categorías — endpoints.
- Autenticación JWT + RBAC + 2FA TOTP (otplib) — `features/twofactor`.
- PWA instalable standalone — manifest + sw.js autoUpdate.

**Evidencia:**
```bash
# En PC (repo):
curl -s https://labandera.lat/api/articles | head -c 400
curl -I https://labandera.lat/manifest.webmanifest
curl -I https://labandera.lat/sw.js
```

## C2 — Organización del código (✅)
Separación: `backend/{controllers, routes, middlewares, features}` y
`frontend/{pages, components, hooks, services}`; services por dominio del dominio.

```bash
ls backend/src backend/src/features frontend/src/app frontend/src/app/services
```

## C3 — Diseño responsivo y compatibilidad (✅)
Grids con `md:flex`, sheet modal, hero con `aspect-ratio`. Verificado en captures
desktop/mobile prod.

```bash
ls demo-captures/home-desktop.png demo-captures/home-mobile.png
# En servidor:
curl https://labandera.lat | grep -oE 'class="[^"]*md:[^"]*"' | head -3
```

## C4 — Características PWA (✅)
- `manifest.webmanifest`: ✅ 200 — standalone + icono 192/512 + CSP.
- `sw.js`: ✅ 200 — Workbox denylist `/api/`.
- Instalación en celular (ADB) verificada.

```bash
curl -I https://labandera.lat/manifest.webmanifest   # 200 text/json
curl -I https://labandera.lat/sw.js                  # 200, cache-first
```
