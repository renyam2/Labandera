# Limitaciones de infraestructura — Producción

> Registra las limitaciones reales del servidor de producción y su impacto
> medido. No son bugs: son restricciones de hardware/topología.

## Servidor de producción

- Sistema: **Ubuntu 26 LTS** (server)
- CPU: **Intel i3-5005U** (dual-core, 2.0 GHz base)
- RAM: **8 GB DDR3**
- Disco: **240 GB SSD SATA**
- Runtime: Node.js + PM2 (backend + frontend estático); acceso expuesto a Internet vía Cloudflare Tunnel (`cloudflared`), sin servidor de proxy local
- Una sola región/host; sin CDN de contenido adicional ni réplica

## Impacto medido (Lighthouse mobile, producción)

| Métrica | Resultado | Nota |
|---|---|---|
| LCP | **3.9–4.1 s** (0.48–0.51) | Límite de hardware + latencia WAN, no de payload |
| FCP | **1.6–1.7 s** (0.92–0.94) | ✅ |
| SI | **1.7–2.5 s** (0.98–1.00) | ✅ |
| CLS | **0–0.041** (0.99–1.00) | ✅ |
| TBT | **100 ms** (0.98) | ✅ |
| Overall | **0.80–0.86** | ✅ |

**El estándar de LCP ≤ 2.5 s no se cumple** porque el cuello de botella es la
capacidad del servidor (CPU limitada para servir contenido, RAM compartida con
PostgreSQL) y la latencia de red/DNS — no el tamaño del payload (el hero ya se
sirve como WebP 960px de ~25 KB).

## Fixes aplicados que no solucionan esta limitación

- Fuentes con `preconnect` + stylesheet + preload Barlow 700/800
- Hero con `aspect-ratio` + `loading=eager` + `fetchPriority=high` (CLS/LCP)
- Backend: variantes on-the-fly con `sharp` (WebP 640/960/1280/1600, cache 1y)
- Frontend: hero con `srcset` a variantes (~−79% en el hero)

Estos cambios redujeron bytes y bloqueos de render, pero LCP prod se estabilizó
en **3.9–4.1 s** — no cumple el estándar.

## Otras limitaciones estructurales

- **Sin cache de variantes on-the-fly**: cada request de imagen recomputa el
  resize (~100–200 ms CPU). Con pocas imágenes es inocuo; con decenas de miles
  obligaría a pre-generar o cachear en disco.
- **Una sola región/host**: sin HA, sin balanceo, sin CDN edge adicional.
- **DB en el mismo host** (PostgreSQL, 8 GB DDR3): pool de conexiones y CPU del
  API compartidos.
- **Deploy manual**: `deploy.sh` + `pm2 restart all`; sin pipeline CI/CD.
- **RAM 8 GB DDR3**: con Node + PostgreSQL + cloudflared, cabeza reducida.

## Qué sería necesario para eliminar esta limitación

- CDN edge adicional: el contenido aún proviene del origen vía Cloudflare Tunnel
- Variantes pre-generadas en upload time (o cache de disco)
- Infra con mejor CPU/RAM (≥4 cores / 16 GB DDR4+ o PaaS)
- Cluster/HA o réplica de lectura para PostgreSQL

**Conclusión:** producción es estable y aceptable para el alcance del sitio; el
gap a 2.5 s LCP es **estructural, no de código**.
