# F1 · F2 · G1 — Demo, Dominio, Innovación

## F1 — Demostración del proyecto (🟢)
Plan completo en `DEMO-PLAN.md` — Checklist pre-run, secuencia F1 (sitio, PWA,
2FA, tests, Lighthouse, watch standalone), respaldo de fallos.

**Evidencia:** `DEMO-PLAN.md` + `demo-captures/` (desktop/mobile/lighthouse).

```bash
cat DEMO-PLAN.md
ls demo-captures/
```

## F2 — Dominio técnico y explicación (🟢)
**Evidencia:** `DEMO-PLAN.md` (script F2: arquitectura, seguridad, decisiones,
rendimiento) — el evaluador recibe el esquema de explicación.

```bash
cat DEMO-PLAN.md | grep -A 15 "Script F2"
```

## G1 — Innovación y utilidad (✅/🟢)
- 2FA TOTP con app de autenticación (otplib) en prod
- PWA standalone con offline
- Variantes de imagen on-the-fly con sharp (−79% bytes hero) — nueva funcionalidad
- srcSet responsive del hero

**Evidencia:**
```bash
git log --oneline -5
curl -I https://labandera.lat/wear-app.apk
curl -I https://labandera.lat/sw.js
```
