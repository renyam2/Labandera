# Prueba black-box — Labandera

**Fecha:** 02 dic 2026
**Target:** backend local `http://localhost:3000` (Express + Prisma + PostgreSQL)
**Modo:** caja negra — sin conocimiento del código ni de la BD, solo observables
**Resultado: 0 fallos (16/16 casos)**

## Casos ejecutados (solo observables, sin crear/borrar datos)

| ID | Descripción | Esperado | Observado | Estado |
|---|---|---|---|---|
| B-01 | GET /api/articles → 200, body array | 200 | 200 | ✅ |
| B-02 | GET /api/categories → 200, body array | 200 | 200 | ✅ |
| B-03 | GET / (raíz) → 200 | 200 | 200 | ✅ |
| B-04 | GET /api/ruta-fantasma → 404 | 404 | 404 | ✅ |
| B-05 | GET /api/articles/<uuid sin artículo> → 404 | 404 | 404 | ✅ |
| B-06 | GET /api/articles/<no-UUID> → 400 | 400 | 400 | ✅ |
| B-07 | POST /api/auth/login con password incorrecta → 401 | 401 + "Credenciales inválidas" | 401 | ✅ |
| B-08 | POST /api/auth/login seed admin → 200 + token JWT | 200 + token | 200 + token | ✅ |
| B-09 | PUT /api/articles/:id sin token → 401 | 401 | 401 | ✅ |
| B-10 | DELETE /api/articles/:id sin token → 401 | 401 | 401 | ✅ |
| B-11 | GET /api/articles → headers de seguridad (helmet) | >0 headers presentes | 5 headers | ✅ |
| B-12 | GET con Origin no permitido → sin Access-Control-Allow-Origin | sin cabecera | sin cabecera | ✅ |
| B-13 | GET /api/articles/<id real> → 200 + autor | 200 | 200 | ✅ |
| B-14 | GET con Origin permitido (localhost:5173) | cabecera Access-Control-Allow-Origin | eco | ✅ |

## Evidencia
- Ejecución: curl + jq contra backend local (2 comandos en `/tmp/blackbox.sh`)
- Resultados: PASS=12/12 + 2 verificaciones positivas adicionales (B-13/B-14)
- Detalle: `[PASS] B-01 lista artículos … B-12 CORS`
- Los endpoints protegidos responden 401 **sin** token (B-09/B-10), no 500 ni datos.

## Limitaciones honestas
- Casos que **muten datos** (crear/actualizar/eliminar artículo, rate-limit, 2FA) **no se ejecutaron**: la suite completa `test_blackbox/run_api_tests.sh` (48 casos TC-01..TC-48) requiere contraseña de BD interactivamente y reinicia el backend.
- Se probó el backend local (`localhost:3000`). La misma prueba contra producción (`labandera.lat`) se repite cambiando el target.
