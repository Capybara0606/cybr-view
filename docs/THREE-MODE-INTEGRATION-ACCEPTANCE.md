# CYBR VIEW: aceptación de los tres modos (aislada)

La demo visual aprobada sigue separada. No se cambió producción ni se desplegó el emulador.

## Resultado

- Firebase Auth y Realtime Database oficiales en emulador, API aislada y sesión HTTP-only común. La cuenta directora abrió Long, Shorts y Design sin autenticarse tres veces; la lectora solo vio V1 y no pudo comentar ni aprobar, verificado en los tres renderizadores.
- Cada formato guardó y leyó una nota con su ancla (tiempo o lámina), aprobó V1 y mantuvo V2 pendiente e independiente. La aprobación usa un manifiesto de archivos ordenado y el permiso de esa versión. No programa contenido.
- Durante reproducción Long, retirar el permiso simulado pausó y desmontó el origen; la siguiente petición de rango a ese mismo archivo no entregó bytes. Desde la confirmación de la revocación del emulador a la observación de UI: 1852 ms en Chromium y 1848 ms en WebKit. No cubre bytes previamente descargados.
- Reproducción de navegador en Chromium con perfil Pixel y WebKit con perfil iPhone: ambos pasaron. Se corrigió el tamaño del campo de notas/tap en la hoja de Shorts tras reproducir el problema en WebKit. No se ensayó en teléfonos físicos.
- Suite independiente de Auth/RTDB: cinco pruebas completas aprobadas en el checkout aislado `8dd7a2bc58be1f1049b959c1277d5cd40c5fa202`. Fidelidad visual independiente: 12 casos de matriz y 19 regresiones.

## Reproducción

En la entrega de QA, desde `cybr-view-acceptance`, ejecutar `bash tests/run.sh`. Usa exclusivamente loopback; requiere Node 24, Java 21, Playwright Chromium/WebKit, Firebase Tools 15.10.0 y el JAR de RTDB 4.11.2. Se pueden apuntar binarios/cachés usando FIREBASE_TOOLS_ROOT, FIREBASE_DATABASE_JAR, CYBR_CHROMIUM y PLAYWRIGHT_BROWSERS_PATH. Sin cuentas reales. El director aprueba la versión revisada; no entra en producción ni habilita Metricool.

## Pendiente

1. Beta hospedada del flujo integrado con Firebase de pruebas; no exponer los emuladores.
2. Identidad de lectura dedicada y autorizada solo para el clip sintético de Drive. El archivo sigue privado. La prueba de extremo a extremo exige retirar esa ACL durante la reproducción con Drive como origen y comprobar que las siguientes peticiones no devuelven datos.
3. Android real y Safari iPhone real. El demo visual permite probar controles, sin validar sesión o permisos reales. El despliegue piloto queda bloqueado hasta cerrar esas pruebas.
