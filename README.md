# Invitación para salir

## Requisitos
- Node.js instalado.

## Cómo iniciar
1. Descomprimí la carpeta.
2. Abrí una terminal dentro de la carpeta.
3. Ejecutá `npm install`.
4. Ejecutá `npm start`.
5. Abrí http://localhost:3000 en el navegador.

Las respuestas se agregan automáticamente a `respuestas.json`. Si acepta directamente o acepta después de elegir «Bueno, lo pienso», podrá seleccionar fecha y hora; ambas se guardan junto con el tipo de aceptación.
Para que otra persona pueda abrir la página desde su dispositivo, tenés que publicar este proyecto en un servidor compatible con Node.js. En ese caso, asegurate de que el servidor permita escritura en la carpeta o configurá una ruta de almacenamiento persistente.

La página registra cada elección y su fecha/hora. Después de un segundo rechazo, muestra un mensaje de cierre respetuoso.
