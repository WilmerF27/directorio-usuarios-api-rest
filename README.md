Directorio de Usuarios desde API REST

Aplicación web interactiva que consume datos de usuarios desde una API REST pública (JSONPlaceholder), permitiendo filtrar resultados en tiempo real, consultar información detallada por usuario y recargar peticiones de forma segura.

Funcionalidades
Consumo asíncrono de API: Peticiones HTTP gestionadas con fetch y async/await.

Filtro en tiempo real: Búsqueda instantánea por nombre o ciudad que conserva el estado activo incluso al recargar los datos desde la API.

Control de peticiones concurrentes: Implementación de AbortController para cancelar solicitudes anteriores si el usuario recarga repetidamente, evitando respuestas cruzadas o errores innecesarios.

Vista de detalle interactiva: Despliegue dinámico de información adicional (teléfono, sitio web y dirección completa) al hacer clic sobre cada tarjeta.

Gestión de estados de interfaz: Indicadores visuales claros para carga (loading), resultados (info) y errores de red (error).

Tecnologías utilizadas

HTML5

Tailwind CSS (vía CDN)

JavaScript (ES6+)

## Demo en vivo
puedes probar la aplicación directamente aqui: [Ver demo] (https://wilmerf27.github.io/directorio-usuarios-api-rest/)
