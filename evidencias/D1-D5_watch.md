# D1 · D2 · D3 · D4 · D5 — Smart Watch / Dispositivo

## ⚠️ Contexto honesto
El proyecto tiene app del smart watch (`mx.labandera.wear`) — la app se sirve
como APK (`/wear-app.apk`) y está diseñada para la pantalla del watch. **Sin
reloj físico disponible**, esta categoría queda pendiente hardware. El APK corre
en el celular como **sustitución**, no como diseño para teléfono.

**Evidencia parcial disponible hoy:** la app es instalada/lanzable desde el celular
como sustituto; el sitio se ve desde PC/laptop/celular.

## D1 — Comunicación con dispositivo
⚠️ Sin hardware — no ejecutado con smart watch físico.
> Comando a ejecutar con el watch: probar instalación del APK y la sincronización
> fitsync/watchcontrol hacia el backend.
> ```bash
> # En servidor:
> pm2 status
> # El backend sirve los endpoints de sync (verificado: /api/articles responde)
> ```

## D2 — Sensores o capacidades físicas
⚠️ Sin hardware — requiere reloj físico (movimiento, luz, sensores) — no ejecutado.

## D3 — Transferencia y procesamiento
⚠️ Sin hardware — sync fitsync hacia el backend: verificar endpoint `/api/...` con el watch real.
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
⚠️ Sin hardware (permisos del watch y desconexiones/reconexión) — pendiente.
