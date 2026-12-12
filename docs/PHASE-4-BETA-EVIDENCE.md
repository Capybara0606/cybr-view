# CYBR VIEW · Fase 4: beta privada
Fecha: 11 de diciembre de 2026 (El Salvador). Rama de evidencia independiente de main; no despliegue en producción. No contiene credenciales, datos, rutas privadas de usuarios ni archivos de clientes.

## Alcance y cambios
- Shorts, Long y Design usan un contrato común de revisión por versión. Shorts recuperó un modo de pantalla completa, arrastre vertical, pausa y 2×. Design admite una imagen y carrusel con notas por lámina; Long y Shorts admiten notas con tiempo. Los borradores permanecen en la versión en la que se escribieron.
- Entorno privado de prueba con datos ficticios y base D1 propia. El agente puede listar, descargar dentro de su ámbito, comentar y cargar una versión nueva de hasta 256 KiB; solo una cuenta humana de dirección aprueba. El registro separa los actores.
- Metricool simulado: una aprobación del archivo exacto es obligatoria; las operaciones simultáneas sobre el mismo destino y contenido, incluso con horarios distintos, producen un solo registro. Sin envío a redes.

## Reproducir
1. En el código privado de la beta, usar Node 24 y ejecutar `npm run build && npm test`. Seis grupos de contrato más el grupo raíz: aislamiento, medios, roles/comentarios, carga inmutable, aprobación/deduplicación y revocación/resultado incierto.
2. Ejecutar `PORT=8704 node tests/local.mjs` para la prueba aislada. Validar perfil de revisión vs. dirección; pestaña Shorts > Ver reel > deslizamiento y 2×; Long > buscar segundo y comentar; Design > nota por lámina > cambiar versión > verificar que no arrastra notas.
3. En el entorno privado alojado, con acceso autorizado, verificar las versiones con dos sesiones distintas. Repetición alojada confirmó el rechazo anónimo, cinco identidades aisladas, rango privado, comentario persistido, y una sola recepción simulada ante cuatro solicitudes concurrentes. Tras revocar, no se creó un trabajo nuevo. El ensayo local de revocación comprobó que no se emitió otro bloque tras los primeros 32 KiB.
4. Antes del montaje: fase 3 exacta `2eec93fe`, 30 pruebas Node, 19 de emulador y 12 combinaciones Chromium/WebKit. No confundir ese entorno Firebase con el almacenamiento D1 de la prueba integrada.

## Límites y siguiente piloto
No se invita a clientes ni se usa material real todavía. Probar de punta a punta una revisión privada fijada en Drive, permisos por archivo, Safari en iPhone/macOS y Chrome Android físicos. No considerar recuperables los bytes ya descargados. La integración real con KIRU no está validada: [Metricool OAuth MCP en Free; API directa Advanced/Custom](https://help.metricool.com/mcp-limits-and-plan-requirements-h72jg). Si no existe borrador verificable en el conector, usar entrega al operador. No se compró un plan ni se solicitó cambiar producción. [Referencia de cuotas Workers](https://developers.cloudflare.com/workers/platform/pricing/) y [D1](https://developers.cloudflare.com/d1/platform/pricing/), no garantía de la cuota del anfitrión.

## Resultado independiente
- Arquitectura/seguridad: **8,5/10** para la beta privada con datos sintéticos. Verificación separada de rechazo anónimo del inicio, listado API y descarga; base aislada; caducidad explícita de aprobación a siete días; reenvío simulado no duplicado. No equivale a validar Drive real, un proveedor externo o una autorización por archivo.
- Producto/UX: **8,9/10**. Ocho escenarios en Chromium/WebKit (escritorio, tablet, móvil vertical y horizontal); comprobación táctil en Chromium. Revalidación de los títulos a 320/390 px y del error de reproducción visible en pantalla completa mediante una respuesta de prueba 404.
- Compilación alojada verificada `d4fe73dd9c6ba253e454b7e2d06a4958ccabd83d` (fuente privada). CSS servido SHA-256 `aa343d8e3870e7721c85db97dda22a89086f469ed0f8bd7a6e991c86777cde08`. La mejora de UX tras la prueba de ocho escenarios fue solo CSS. No se usó la PC del propietario. Validaron dos evaluadores alternativos independientes; Codex nativo no estuvo operativo en este entorno.
- **Decisión: beta interna sí; lanzamiento a clientes, pendiente.** El objetivo de 9/10 en ambas áreas no está alcanzado. Tras validar Drive/permiso y reproducción física con subtítulos y un lote de diez o más videos, repetir auditorías antes de invitar o considerar programación real.
