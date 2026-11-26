# Full Stack Open, parte 10: React Native

Ejercicios de la parte 10 (React Native) del curso [Full Stack Open](https://fullstackopen.com/) de la Universidad de Helsinki.

Es la aplicación **Rate Repository**: una app móvil hecha con React Native y Expo para ver y valorar repositorios de GitHub. Los datos vienen del servidor GraphQL del curso, [rate-repository-api](https://github.com/fullstack-hy2020/rate-repository-api).

## Qué hace

- Lista de repositorios valorados con estrellas, forks, número de reseñas y nota media. Se puede ordenar (más recientes, mejor y peor valorados) y filtrar por nombre mientras se escribe (con *debounce* de 500 ms).
- Vista de un repositorio con botón para abrirlo en GitHub y la lista de sus reseñas.
- Las dos listas cargan más elementos al llegar al final (*scroll* infinito con paginación por cursor).
- Registro, inicio y cierre de sesión. El token se guarda con AsyncStorage.
- Formulario para escribir una reseña y vista "My reviews" con las reseñas propias, desde donde se puede ir al repositorio o borrar la reseña (pide confirmación).
- Formularios con Formik y validación con Yup.

## Ejercicios por capítulo

| Capítulo | Ejercicios | Contenido |
| --- | --- | --- |
| 2 | 10.1 y 10.2 | Proyecto con Expo y ESLint |
| 3 | 10.3 a 10.10 | Lista de repositorios, barra superior, rutas, formulario de acceso y fuente según plataforma |
| 4 | 10.11 a 10.16 | Apollo Client, variables de entorno, login con token guardado y cierre de sesión |
| 5 | 10.17 a 10.27 | Pruebas, vista de un repositorio, reseñas, registro, orden, filtro, mis reseñas y *scroll* infinito |

## Cómo arrancarlo

1. Poner en marcha [rate-repository-api](https://github.com/fullstack-hy2020/rate-repository-api) siguiendo su README (`npm run build`, `npm run seed:run` y `npm start`). El servidor GraphQL queda en el puerto 4000.
2. Copiar `.env.example` a `.env` y poner en `APOLLO_URI` la dirección del servidor. Con el móvil (Expo Go) hay que usar la IP del ordenador en la red local en vez de `localhost`.
3. `npm install` y después:
   - `npm start`: Expo (se abre en el móvil con Expo Go o en un emulador).
   - `npm run web`: versión web en el navegador.
   - `npm test`: pruebas con Jest y React Native Testing Library.
   - `npm run lint`: ESLint.

## Notas

- Se usa Expo SDK 50, que es la versión que indica el material del curso.
- Apollo Client va en la versión 3 (con `graphql` 15), que funciona con el Metro de Expo SDK 50 sin configuración extra.
- En la versión web, `Alert.alert` no muestra nada, así que para confirmar el borrado de una reseña se usa `window.confirm`. En el móvil sale la alerta nativa.

## Uso de IA

Estos ejercicios se hicieron con ayuda de un asistente de IA (Claude, de Anthropic), bajo mi dirección. El asistente escribió la mayor parte del código y lo comprobó con las pruebas de Jest y con la versión web de la aplicación.
