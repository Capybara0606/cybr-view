# CYBR VIEW: incorporación del dashboard editor al candidato de beta

**Probado en entorno aislado. No se publicó ni se cambió producción.**

El dashboard usa una sesión de Firebase Auth emulada por cuenta y no el selector de rol ni almacenamiento local de la demo visual. Los cambios se guardan en RTDB emulada. Editor, revisor y cuenta ajena se prueban en tres sesiones distintas.

- Long, Shorts y Design: creación del proyecto con archivos y asignación efectiva al revisor.
- Design: el orden editado se refleja en la revisión; la nota queda en su lámina.
- Shorts: lote de dos reels; la nota del primero no aparece en el segundo. La aprobación corresponde al lote de esa versión.
- V1 conserva su decisión; V2 inicia pendiente, sin comentarios o aprobación de V1. La cuenta ajena no ve los proyectos asignados a otra.
- Suites del navegador aprobadas en Chromium con perfil Android y WebKit con perfil iPhone. Se eliminó la dependencia del decodificador para leer los metadatos de duración del archivo al cargar un MP4 pequeño. Falta validar en dispositivos físicos.
- Suite separada oficial Auth/RTDB: 8/8, incluyendo creación concurrente, rechazo de aprobación de editor, persistencia al recrear el handler, aislamiento por versión y retirada del permiso de V1 sin afectar V2. Backend local `2991db3015ea3299adb642bb2594b453365faf8a`.

## Repetir
En el candidato de integración, `bash tests/run.sh chromium` y `bash tests/run.sh webkit`. Solo usa emuladores oficiales en loopback y fixtures generados. Ningún token real ni credencial de cliente. El backend de la beta emulada limita archivos a 8 por lote y 1.2 MB total; el formulario de esta prueba aplica 256 KB por archivo y 1 MB por versión.

## Condiciones de despliegue
1. Provisionar un Firebase Spark separado con Email/Password y RTDB, dos cuentas de prueba y permisos mínimos para desplegar. No reutilizar el proyecto, cookies, credenciales ni reglas de producción. El adaptador de loopback no se expone en Internet.
2. Autorizar una identidad de lectura dedicada para un único archivo sintético privado de Drive y fijar su revisión; verificar entrega y pérdida de acceso durante la reproducción real, sin sustituirlo por el resultado del emulador.
3. Probar el enlace de beta con ambas cuentas y dispositivos antes de un piloto. Sin clientes, cambios de Google Sign-In ni Metricool real.