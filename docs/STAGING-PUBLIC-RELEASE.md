# CYBR VIEW: beta integrada publicada

13 dic. 2026. [Sitio de la beta](https://cybr-view-beta-integrada.deepaloes2.chatgpt.site). La portada admite visitas anónimas; los proyectos y medios requieren sesión autorizada. Aislado de producción. Sin publicaciones ni llamadas a Metricool.

## Evidencia
- Versión alojada appgprj_6b1eb01e2b6c81918aa8afb720055363~appgver_5b6c9ac4e6908191a9b06c17d3e3c7dd, publicación appgdep_6b1eb28dd37c8191829c1fa95023187d, revisión de fuente 7a5624929d4e953066d9ae0a39502e4cbf3db524.
- Prueba del mismo Worker alojado como candidato privado con Firebase real (proyecto Spark aislado, Auth y RTDB) y sesiones D1. Long, Shorts y Design: editor crea y asigna una versión; la cuenta no asignada recibe 403; el revisor autorizado lee un rango de bytes, comenta y aprueba; el editor no puede autoaprobar; una V2 de Design con orden cambiado recibe un manifiesto nuevo y no hereda aprobación. Cerrar sesión corta el acceso. ID de la prueba: livemxlyw12c.
- Después de abrir la portada al público: HTTP 200 sin sesión, formulario de acceso verificado en navegador, catálogo y enlace de un medio real de prueba devuelven 401 sin sesión. Una cuenta de editor de prueba inició sesión y abrió la lista de proyectos alojada, sin usar el acceso de servicio.
- La cuenta autorizada del propietario está habilitada como editora; puede pedir su enlace de activación desde el formulario. No se enviaron correos desde esta ejecución.
- Los archivos de pruebas proceden de fixtures sintéticos. Límite de la interfaz: 256 KiB por archivo y 1 MiB total por versión. No validado para medios reales de cliente, archivos privados de Drive o iPhone/Safari físico. No sustituye el piloto con Drive nativo.

No se modificó la rama main o el CYBR VIEW productivo. No se añadieron planes pagados.

### Revocación en una sesión activa
En el enlace público, un revisor autorizado recibió HTTP 206 de una versión de Long. Se quitó únicamente su permiso de esa versión en Firebase; el rango siguiente devolvió 403 para esa misma sesión, mientras Dirección recibió 206. Se restauró el permiso del revisor de prueba después de la comprobación. Esto prueba revocación CYBR de nuevas lecturas, no revocación de Drive ni eliminación de bytes ya descargados.
