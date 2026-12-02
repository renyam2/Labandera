# A1 · A2 · A3 — Planteamiento, Seguimiento, Decisiones

## A1 — Planteamiento del problema (✅)
Problema: sitio de noticias moderno con autenticación, 2FA y PWA, sin un solo
sistema monolítico. Arquitectura separada frontend/backend.

**Evidencia:** `README.md` (raíz) con descripción, estructura, pasos de instalación y requisitos.

```bash
cat README.md
```

## A2 — Seguimiento de avances (✅)
Avances documentados en commits + `docs/plan-de-avances.md` / `docs/avances-evidencia/`.

**Evidencia:** `git log --oneline` muestra la progresión; avances con fecha.

```bash
git log --oneline -20
ls docs/avances-evidencia/
```

## A3 — Decisiones y cambios documentados (✅)
**Evidencia:**
- `LIMITACIONES-INFRAESTRUCTURA.md` — limitaciones E3 (hardware/infra).
- Commits atómicos con mensajes claros (variantes sharp, srcset, PWA, 2FA).
- `demo-captures/` + `DEMO-PLAN.md`.

```bash
cat LIMITACIONES-INFRAESTRUCTURA.md
git log --oneline --stat -10
```
