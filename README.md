# CHAROLAMODE

Sitio editorial de la marca CHAROLAMODE con portada, archivo interactivo de colecciones, páginas de lookbook y consultas por WhatsApp.

## Desarrollo

```sh
npm install
npm run dev
```

Abrir http://localhost:3000. Para acceder desde otro dispositivo en la red local, agregar su dirección a `allowedDevOrigins` en `next.config.ts` si cambia la IP del servidor.

## Verificación

```sh
npm run lint
npm run build
```

El contenido de las colecciones y el número de WhatsApp se configuran en `src/data/collections.ts`. Las fotografías y fuentes se sirven desde `public`. Revisar los datos e imágenes de muestra antes de publicar.


