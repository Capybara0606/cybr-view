# CYBR VIEW · Fidelidad de Shorts y Long

Prueba aislada. No modifica el sitio privado existente ni producción. No conecta Firebase, Drive ni Metricool, no usa material de clientes y no sincroniza comentarios.

## Origen de las interfaces

- **Shorts:** el piloto con identidad CYBR de `2eec93fe890e72ed6ab82576bad9b1c76adebb21`. HTML y CSS idénticos. El controlador solo cambia el import de la sesión para conservar su almacenamiento ficticio y no modificar la sesión de Long.
- **Long:** base de producción `5e7b7ee148ba00381c538835d83bd3f30312a6ad`. Los módulos `app.js`, `player.js`, `review-comments.js`, `review-polish.js` y `session.js` son idénticos a la referencia; del HTML solo se retiraron las cargas de Firebase en esta copia. Configuración y clips sintéticos locales.
- **Design:** quedó en la implementación local existente.

## Evidencias

- Matriz Playwright: 12/12 resultados en Chromium 156 y WebKit 26.5, con escritorio y perfiles emulados Pixel 7 e iPhone 13. Long y Shorts: reproducción/pausa, seek, proporciones; Design: navegación y nota por pieza.
- Prueba táctil aislada: 12 clips, viewport completo, audio no silenciado, degradado, poster, 2× al sostener (vuelve a 1×), pausa y barra, salto de clip, una fuente activa, comentario al segundo 6, aprobación V1 no heredada por V2, reversión al fallar almacenamiento y cero solicitudes salientes permitidas.
- Regresiones Long/Drive/catálogo: 19/19. Verificación byte a byte de los archivos de referencia citados.

## Repetición en la copia aislada

```sh
node --test tests/*.test.mjs
CYBR_COMPAT_PORT=4381 bash tests/phase3-compat/run.sh --target chromium
CYBR_COMPAT_PORT=4383 bash tests/phase3-compat/run.sh --target webkit
PORT=4382 node server.js
# En otra terminal
CYBR_TEST_PORT=4382 python tests/shorts-local-smoke.py
```

El servidor escucha solo en loopback. Punto de entrada: `/fidelity.html`. La matriz requiere Playwright, Chromium/WebKit y FFmpeg; `CYBR_CHROMIUM` permite indicar el binario disponible. La prueba física y el audio con material real no fueron validados en esta corrida.

**Siguiente paso de integración:** conservar estos dos renderizadores e insertar la sesión autorizada por versión debajo, sin trasladar a la beta los permisos de la muestra local. Repetir las pruebas de identidad, lectura, revocación y aprobación al conectar esa capa.