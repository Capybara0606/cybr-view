# Google Drive: revocación del enlace directo

11 de diciembre de 2026 (El Salvador). Solo se usó un MP4 ficticio en una carpeta privada, sin archivos de clientes.

1. Drive mostraba un propietario y una segunda cuenta con permiso explícito de lector; no había acceso general. Desde Android, el lector confirmó que abrió el enlace directo y reprodujo el video.
2. El propietario quitó el permiso del lector en el diálogo de compartir de Drive y guardó el cambio. Una lectura de metadatos posterior confirmó que solo permanecía el propietario y que el archivo ya no estaba compartido.
3. Al volver a abrir el enlace con la misma cuenta lectora, el usuario reportó que Drive le indicó que no tenía permisos.

**Resultado:** pasó la prueba de reapertura del enlace directo después de la revocación. No mide tiempo de propagación, recuperación de datos ya cargados ni revocación durante reproducción activa en CYBR. Esa prueba y la validación física del reproductor de CYBR siguen pendientes según [los criterios de integración](DRIVE-INTEGRATION-GATE.md). No se cambió producción.
