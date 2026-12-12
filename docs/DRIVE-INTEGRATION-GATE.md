# Drive: condiciones para integrar con CYBR VIEW

Estado al 11 de diciembre de 2026 (El Salvador): **no integrar aún**. Solo se modificó documentación en esta rama; no se desplegó ni se cambió producción.

## Verificación reproducible

- Base actual de GitHub `main` (`5e7b7ee148ba00381c538835d83bd3f30312a6ad`), probada desde una copia aislada: `node --test tests/drive-review.test.mjs tests/player-recovery.test.mjs tests/review-catalog.test.mjs` → **19/19**.
- Código aislado de ensayo (`bae62a85ddf81c8bd77451894b14d5b98f85225f`): `npm test` → **14/14**. Los ensayos del puente usan señales controladas; no equivalen a revocación real de Google.
- Hallazgo de compatibilidad: la prueba de la ruta de Drive vigente exige abrir el archivo original sin pasar por el worker. No cambiar esa ruta para los proyectos existentes. La ruta protegida debe habilitarse solo por proyecto de piloto en staging y quedar desactivada por defecto. Un rechazo del proveedor en la ruta protegida no debe terminar en una URL directa ni en un archivo alternativo.
- El archivo ficticio de Drive tiene únicamente propietario y lector explícito. Esa confirmación es de permisos, no prueba todavía reproducción del lector ni revocación durante una sesión.

## Prueba que falta

1. Usar una identidad lectora real, separada del propietario, limitada al único video ficticio. Confirmar reproducción dentro de CYBR y que una solicitud autenticada de video llega correctamente. Mantener el permiso de CYBR fijo durante la prueba.
2. Quitar el permiso **en Drive** con reproducción activa. Registrar sin secretos la hora de cambio confirmada, la primera respuesta que niega nuevos datos y el estado del reproductor. Comprobar que no entrega nuevos bytes, que no cambia a un enlace directo y que al reabrir sigue negando acceso. Distinguir bytes ya almacenados en el navegador de bytes entregados después.
3. Repetir el flujo de revisión y la protección en Chrome Android y Safari iPhone físicos; la emulación no sustituye la prueba física. Si falla, corregir en staging y repetir antes de recomendar integración.
4. Habilitar solo un proyecto al pasar la prueba, mantener intacto el flujo previo y comprobar que desactivar el piloto revierte al comportamiento anterior para proyectos no migrados. Ninguna publicación real ni cambio de autenticación en este bloque.
