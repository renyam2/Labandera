#!/usr/bin/env bash
BASE="http://localhost:3000"
pass=0; fail=0
check() { # $1 nombre, $2 esperado, $3 observado, $4 detalle
  if [[ "$2" == "$3" ]]; then echo "[PASS] $1 — $4"; pass=$((pass+1)); else echo "[FAIL] $1 — esperado $2, observado $3 — $4"; fail=$((fail+1)); fi
}

# B-01: GET /api/articles — respuesta válida
code=$(curl -s -o /tmp/bb.json -w "%{http_code}" "$BASE/api/articles")
[[ $(head -c 1 /tmp/bb.json) == "[" ]] && ok="body array" || ok="body no array"
check "B-01 lista artículos" "200" "$code" "body: $ok"

# B-02: GET /api/categories — respuesta válida
code=$(curl -s -o /tmp/bb.json -w "%{http_code}" "$BASE/api/categories")
check "B-02 categorías" "200" "$code" "body: $(head -c 80 /tmp/bb.json)"

# B-03: GET / (raíz) — 200
code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/")
check "B-03 raiz" "200" "$code" ""

# B-04: ruta inexistente — 404
code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/api/ruta-fantasma")
check "B-04 ruta inexistente" "404" "$code" ""

# B-05: articulo inexistente (UUID válido) — 404
code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/api/articles/00000000-0000-0000-0000-000000000000")
check "B-05 artículo inexistente" "404" "$code" ""

# B-06: UUID inválido — 400
code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/api/articles/no-es-un-uuid")
check "B-06 uuid inválido" "400" "$code" ""

# B-07: login con credenciales inválidas — 401
code=$(curl -s -o /tmp/bb.json -w "%{http_code}" -X POST "$BASE/api/auth/login" -H "Content-Type: application/json" -d '{"email":"admin@labandera.mx","password":"WRONG-NO-EXISTE"}')
check "B-07 login inválido" "401" "$code" "$(cat /tmp/bb.json | head -c 80)"

# B-08: login seed (admin) — 200 + token
code=$(curl -s -o /tmp/bb.json -w "%{http_code}" -X POST "$BASE/api/auth/login" -H "Content-Type: application/json" -d '{"email":"admin@labandera.mx","password":"password123"}')
tok=$(jq -r '.token // empty' /tmp/bb.json 2>/dev/null)
check "B-08 login admin seed" "200" "$code" "token: ${tok:+sí}"

# B-09: PUT artículo SIN token — 401
code=$(curl -s -o /dev/null -w "%{http_code}" -X PUT "$BASE/api/articles/00000000-0000-0000-0000-000000000000" -H "Content-Type: application/json" -d '{"title":"x"}')
check "B-09 PUT sin token" "401" "$code" ""

# B-10: DELETE artículo SIN token — 401 (nunca debe quedar sin autenticar)
code=$(curl -s -o /dev/null -w "%{http_code}" -X DELETE "$BASE/api/articles/00000000-0000-0000-0000-000000000000")
check "B-10 DELETE sin token" "401" "$code" ""

# B-11: headers de seguridad (helmet)
hdr=$(curl -s -D - -o /dev/null "$BASE/api/articles")
has_hide=$(echo "$hdr" | grep -ciE "strict-transport|x-content-type|x-frame|referrer|content-security" || true)
check "B-11 headers seguridad" ">0" "$([[ $has_hide -gt 0 ]] && echo ">0" || echo "0")" "$has_hide headers"

# B-12: CORS — origen no permitido debe recibir sin headers CORS
cors=$(curl -s -D - -o /dev/null -H "Origin: https://evil.example.com" "$BASE/api/articles" | grep -i "access-control-allow-origin" | head -1)
if [[ -z "$cors" ]]; then cors_ok="sin cabecera"; else cors_ok="rechazada"; fi
check "B-12 CORS origin no permitido" "sin cabecera" "$cors_ok" "$cors"

echo "===================="; echo "PASS=$pass FAIL=$fail"
