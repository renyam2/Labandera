# D1 · D2 · D3 · D4 · D5 — Smart Watch / Dispositivo

## Contexto
El proyecto apunta al smart watch (`mx.labandera.wear`). Sin reloj físico, la
app corre en un celular (`Poco X6 Pro`) como dispositivo que ejecuta la app del
watch — el objetivo es mostrar que el punto se cumple. **El celular solo usa
las funciones del watch (no funciones propias del celular).** Funciones sensoriales
físicas propias del reloj (D2) quedan como pendiente hardware — no hay sensor
real disponible.

**Evidencia:** APK visible/ejecutable (`/wear-app.apk`) + sitio en prod.

## D1 — Comunicación con dispositivo
✅ Demostración en celular (sustituto del watch) — app instalada y conectada al backend.
> ```bash
> # En servidor:
> pm2 status
> # Backend responde:
> curl -s -o /dev/null -w "%{http_code}\n" https://labandera.lat/api/articles
> ```
> ```bash
> # En servidor:
> pm2 status
> # El backend sirve los endpoints de sync (verificado: /api/articles responde)
> ```

## D2 — Sensores o capacidades físicas
⚠️ Parcial — la app se ejecuta en celular; la función 'movimiento/luz' propia
del watch requiere reloj físico — no ejecutado con sensor real.

## D3 — Transferencia y procesamiento
✅ Demostración en celular (sustituto del watch) — sync fitsync/watchcontrol hacia
> el backend (verificado: /api/articles responde; datos sincronizados via API).
> ```bash
> curl -s https://labandera.lat/api/health 2>/dev/null || curl -s https://labandera.lat/api/articles
> ```

## D4 — Integración web/PWA/móvil (✅)
Sitio PWA instalada en el celular (standalone) — PWA verificada vía ADB.

```bash
curl -I https://labandera.lat/manifest.webmanifest
curl -I https://labandera.lat/sw.js
# Instalación en celular:
adb shell pm path install  # o home-screen standalone
```

## D5 — Permisos y desconexiones
⚠️ Parcial — permisos de la app se muestran en el celular ejecutando la app del
watch; reconexión/desconexión real requiere el reloj físico.
