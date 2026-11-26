# Full Stack Open, parte 10: React Native

Ejercicios de la parte 10 (React Native) del curso [Full Stack Open](https://fullstackopen.com/) de la Universidad de Helsinki, que ahora se hace en [MOOC.fi](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-react-native).

Es la aplicación **Rate Repository**: una app móvil hecha con React Native y Expo para ver y valorar repositorios de GitHub. Los datos vienen del servidor GraphQL del curso, [rate-repository-api](https://github.com/fullstack-hy2020/rate-repository-api).

## Probar la app con Expo Go

La última versión está publicada con EAS Update. Se abre escaneando este código QR con la app Expo Go (usa la API del curso en `rate-repository-api-2.ext.ocp-prod-0.k8s.it.helsinki.fi`):

![Código QR de la app en Expo](qr-expo.png)

Enlace directo: `exp://u.expo.dev/d2e4e438-a062-47c4-8592-8778d1130b1e/group/3b219e9d-a732-49b7-9018-06e1135cd526`

La publicación se hace con el workflow [`eas-update.yml`](.github/workflows/eas-update.yml), que se lanza a mano desde la pestaña Actions y usa el secreto `EXPO_TOKEN` del repositorio.

## Qué hace

- Lista de repositorios valorados con estrellas, forks, número de reseñas y nota media. Se puede ordenar (más recientes, mejor y peor valorados) y filtrar por nombre mientras se escribe (con *debounce* de 500 ms).
- Vista de un repositorio con botón para abrirlo en GitHub y la lista de sus reseñas.
- Las dos listas cargan más elementos al llegar al final (*scroll* infinito con paginación por cursor).
- Registro, inicio y cierre de sesión. El token se guarda con AsyncStorage.
- Formulario para escribir una reseña y vista "My reviews" con las reseñas propias, desde donde se puede ir al repositorio o borrar la reseña (pide confirmación).
- Formularios con Formik y validación con Yup.

## Ejercicios por capítulo

La numeración es la del curso en MOOC.fi.

| Capítulo | Ejercicios | Contenido |
| --- | --- | --- |
| 2 | 1 y 2 | Proyecto con Expo y ESLint |
| 3 | 3 a 10 | Lista de repositorios, barra superior, rutas, formulario de acceso y fuente según plataforma |
| 4 | 11 a 16 | Apollo Client, variables de entorno, login con token guardado y cierre de sesión |
| 5 | 17 a 29 | Pruebas, vista de un repositorio, reseñas, registro, orden, filtro, mis reseñas, *scroll* infinito (opcional) y publicación con EAS Update |

## Cómo arrancarlo

1. Poner en marcha [rate-repository-api](https://github.com/fullstack-hy2020/rate-repository-api) siguiendo su README (`npm run build`, `npm run seed:run` y `npm start`). El servidor GraphQL queda en el puerto 4000.
2. Copiar `.env.example` a `.env` y poner en `EXPO_PUBLIC_APOLLO_URI` la dirección del servidor. Con el móvil (Expo Go) hay que usar la IP del ordenador en la red local en vez de `localhost`.
3. `npm install` y después:
   - `npm start`: Expo (se abre en el móvil con Expo Go o en un emulador).
   - `npm run web`: versión web en el navegador.
   - `npm test`: pruebas con Jest y React Native Testing Library.
   - `npm run lint`: ESLint (`expo lint`, con `eslint-config-expo` y `eslint-plugin-jest`).

## Notas

- Se usa Expo SDK 55 (React 19 y React Native 0.83), que es la versión que indica el material del curso. La primera versión se hizo con SDK 50 y se actualizó al cambiar el curso.
- Apollo Client va en la versión 4: los hooks y `ApolloProvider` se importan de `@apollo/client/react`, la conexión se crea con `HttpLink` y el token se añade con `SetContextLink`.
- La dirección del servidor se lee de `process.env.EXPO_PUBLIC_APOLLO_URI`: Expo carga sola las variables que empiezan por `EXPO_PUBLIC_`.
- Las fechas de las reseñas salen como "24 Mar 2026" (`date-fns`).
- En la versión web, `Alert.alert` no muestra nada, así que para confirmar el borrado de una reseña se usa `window.confirm`. En el móvil sale la alerta nativa.

## Uso de IA

Estos ejercicios se hicieron con ayuda de un asistente de IA (Claude, de Anthropic), bajo mi dirección. El asistente escribió la mayor parte del código y lo comprobó con las pruebas de Jest y con la versión web de la aplicación.
