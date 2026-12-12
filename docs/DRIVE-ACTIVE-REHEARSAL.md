# Ensayo de revocación con Long Mode activo

11 de diciembre de 2026 (El Salvador). Solo un MP4 ficticio, 98.132 bytes, sin archivos de clientes. No se modificó producción ni se publicó contenido.

- Inicio: el conector de Drive devolvió un propietario y un lector directo, sin grupos ni acceso público. El MP4 local del ensayo se comparó con el SHA-256 del original. El Worker aislado (`bae62a85ddf81c8bd77451894b14d5b98f85225f`) entregó esa copia privada. Se reprodujo en Long Mode con Chromium, con un revisor y un agente de pruebas autorizados al mismo archivo. Antes del cambio, un rango autenticado devolvió 206.
- Mientras el reproductor seguía activo y sin tocar los permisos internos de CYBR, el propietario retiró el permiso del lector en Drive. El conector confirmó un único propietario, sin acceso compartido, con el mismo SHA-256, y el ensayo entregó esa lectura real al verificador local.
- Desde que el ensayo observó la señal de revocación, Long Mode pausó y retiró la fuente del reproductor en **2.678 ms**. Solicitudes autenticadas de rangos nuevos del revisor y el agente devolvieron 503, sin video. Los permisos de ambos en CYBR se mantuvieron durante toda la comprobación.
- Reproducción del ensayo: usar el reproductor y Worker aislados del commit indicado, copiar un MP4 ficticio cuyo SHA coincida y entregar al adaptador de pruebas solo el resultado del conector para ese archivo. Antes y después de retirar el lector, comparar roles y SHA; comprobar reproducción, retirada de la fuente y código de rango antes/después.

**Límite:** se usó una lectura de la cuenta propietaria transferida al ensayo, no consultas automáticas ni streaming autorizados por Drive bajo OAuth del lector. Los 2.678 ms no incluyen la propagación en Drive. No prueba datos previamente almacenados, Safari/iPhone ni Android físicos. No usar con clientes hasta probar la ruta autenticada directa y los móviles.
