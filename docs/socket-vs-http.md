# Comunicacion de datos: HTTP vs Socket

## Contexto del prototipo

La app carga mensajes iniciales con una peticion HTTP GET a JSONPlaceholder al arrancar la pantalla principal.

## Como se implementa HTTP en esta app

- Flujo: cliente solicita datos y el servidor responde.
- Uso en el prototipo: carga inicial de mensajes historicos con fetch.
- Ventajas: simple, facil de depurar, ideal para datos de arranque.
- Limitacion: no mantiene canal activo de comunicacion para mensajes en tiempo real.

## Como implementar Socket para mensajes en tiempo real

Para recibir mensajes instantaneos, se agregaria una conexion persistente WebSocket (por ejemplo con socket.io-client):

1. Abrir conexion al entrar al chat (evento connect).
2. Suscribirse a eventos del servidor, por ejemplo message:new.
3. Al recibir un evento, insertar el mensaje en la lista local.
4. Enviar eventos al servidor para publicar mensajes del usuario.
5. Manejar reconexion automatica y estados de red inestable.
6. Cerrar socket al salir de pantalla para evitar fugas de memoria.

## Diferencia clave

- HTTP: modelo request/response puntual.
- Socket: canal bidireccional persistente con push del servidor.

En un chat real se combinan ambos:

- HTTP para bootstrap de historial y operaciones CRUD puntuales.
- Socket para mensajes en vivo, estados de presencia y notificaciones en tiempo real.

## Recomendacion tecnica

Mantener la API HTTP actual para carga inicial y agregar una capa de servicio Socket independiente para eventos live, con estrategia de reconexion y cola temporal de mensajes cuando no haya conectividad.
