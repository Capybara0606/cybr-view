# CYBR VIEW: prevalidación de beta aislada
**12 de diciembre de 2026. Sin despliegue, sin cambios en producción, sin llamadas a Metricool.**

## Resultado reproducible
Se volvió a correr `bash tests/run.sh chromium webkit` del candidato de editor, con Firebase Auth y RTDB oficiales en emuladores de loopback. Los dos motores terminaron con código 0 en la misma revisión: editor autenticado, carga de los tres modos, orden de láminas, comentario asociado al reel exacto, acceso solo para el revisor asignado, V2 pendiente y aprobación de V1 intacta. Node 24.24.0, Java 21, Firebase CLI 15.10.0, emulador de RTDB 4.11.2, Playwright 1.62.0. Son navegadores emulados; no teléfonos físicos ni una beta hospedada.

Se archivó en el espacio privado de trabajo el candidato ejecutable local con manifiesto SHA-256. Archivo: `cybr-editor-intake-repro-LOCAL-ONLY.tar.gz`, hash `65285d8552951923384463779291abb460b81ea9e3f48159daa82484da0f571b`. El backend incluido corresponde a la revisión local `2991db3015ea3299adb642bb2594b453365faf8a`, no a un commit disponible en este repositorio. El paquete omite la configuración de producción y no es un artefacto de despliegue.

Se preparó un MP4 totalmente ficticio de 70 s con reloj visible y tono audible a volumen bajo: 960×540, H.264/AAC, 10 306 870 bytes, SHA-256 `c0e82720ca3c5a4807b9768e2a62b9b04de51f1274d7c9a4fe2f87e110c54290`. No se subió a Drive. Sirve para probar lectura por rangos de un VL en vez de cargarlo por el formulario de 256 KB.

## Requisito de alojamiento
Firebase Spark separado cubre Auth y RTDB dentro de sus límites; no ejecuta esta API mediante Hosting estático. No usar un preview de Firebase Hosting como barrera privada ni publicar el emulador. [Planes de Firebase](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans), [canales de preview](https://firebase.google.com/docs/hosting/test-preview-deploy).

Candidato a evaluar: un Worker **distinto del productivo** que sirva interfaz y API bajo un mismo origen HTTPS, con Auth/RTDB del proyecto de pruebas. No se ha validado el port, ni el acceso de despliegue, ni los límites del entorno real. Antes de publicar hay que reemplazar los adaptadores de emulador y la sesión de memoria por sesiones seguras compartidas y verificadas contra el proyecto correcto; mantener las comprobaciones de acceso por versión en servidor y dejar los medios privados fuera de assets estáticos. [Compatibilidad HTTP del Worker](https://developers.cloudflare.com/workers/runtime-apis/nodejs/http/), [límites](https://developers.cloudflare.com/workers/platform/limits/).

## Prueba de aceptación hospedada
1. Empezar en **Agregar a revisión**. Editor crea Long, Shorts y Design; otro navegador inicia como revisor y revisa solo los elementos asignados. Una tercera cuenta no los ve. Crear V2 tras aprobar V1: V2 queda pendiente incluso después de cerrar sesión y entrar.
2. Drive privado: asociar el MP4 ficticio a una versión inmutable y usar una identidad lectora exclusiva del archivo. Reproducir y saltar a una parte no descargada. Revocar el permiso de esa identidad en Drive; comprobar que se niegan los nuevos rangos y medir cuánto tarda en detenerse el reproductor. Verificar que el propietario todavía abre el original.
3. Restaurar el permiso del origen y revocar solo el acceso de un revisor en CYBR. Su siguiente lectura falla y la cuenta de control sigue reproduciendo; estas pruebas no retiran bytes ya descargados. [Lectura parcial y revisiones](https://developers.google.com/workspace/drive/api/guides/manage-downloads).
4. En Safari de iPhone y Chrome de Android físicos: sonido, deslizar, buscar en la barra, dejar comentario con tiempo, comprobar V1 aprobada y V2 pendiente. No repetir la demo visual como si validara permisos.
5. Lo probado en Design cubre orden y comentarios por lámina. Aprobación individual, comentarios por zona y anclas temporales en GIF quedan sin aceptación.

**Bloqueo actual:** proyecto Firebase Spark de pruebas y acceso autorizado a su configuración; luego falta validar el alojamiento de API y el origen privado de Drive. No invitar a clientes ni integrar a producción.
