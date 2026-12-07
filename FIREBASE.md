# Simulador Ujieres CCyL · Puesta en marcha con Firebase

La app son dos ficheros estáticos en la raíz del repositorio `simulador-ujieres-ccyl`:

- `index.html`: la aplicación (carga `./banco.js` y el SDK de Firebase desde gstatic).
- `banco.js`: los datos (preguntas, psicotécnicos, fichas, temas, noticias), con el formato de la sección 3.

Mientras `firebaseConfig` tenga `PEGA_AQUI`, la app funciona **sin cuenta** y guarda solo en el navegador. Así puedes probarla antes de configurar Firebase.

## 1. Crear el proyecto

1. Entra en https://console.firebase.google.com y pulsa **Crear un proyecto** (por ejemplo, `simulador-ujieres-ccyl`). Google Analytics no hace falta.
2. En la página del proyecto, pulsa el icono **Web (`</>`)** para registrar una app web. Ponle un apodo (por ejemplo, `simulador-web`) y **no** marques Firebase Hosting.
3. Copia el objeto `firebaseConfig` que aparece y pégalo en `index.html`, en el bloque marcado al principio del script:

```js
/* ===================== CONFIGURACIÓN DE FIREBASE ===================== */
const firebaseConfig = { apiKey: "…", authDomain: "….firebaseapp.com", projectId: "…", storageBucket: "…", messagingSenderId: "…", appId: "…" };
```

Estas claves no son secretas: pueden estar en un repositorio público. Lo que protege los datos son las reglas de Firestore (paso 4).

## 2. Activar Google como proveedor

1. Menú **Compilación → Authentication → Comenzar**.
2. Pestaña **Método de acceso → Google → Habilitar**. Elige el correo de asistencia y guarda.

## 3. Autorizar el dominio de GitHub Pages

1. **Authentication → Configuración → Dominios autorizados → Agregar dominio**.
2. Añade `juangmedac.github.io` (solo el dominio, sin `https://` ni la ruta del repositorio).

`localhost` ya viene autorizado, por si la pruebas en local con un servidor (`python3 -m http.server`).

## 4. Crear Cloud Firestore y poner las reglas

1. **Compilación → Firestore Database → Crear base de datos**.
2. Ubicación: `eur3 (europe-west)` o `europe-southwest1 (Madrid)`. No se puede cambiar después.
3. Empieza en **modo de producción**.
4. Pestaña **Reglas**: borra lo que haya, pega el contenido de `firestore.rules` y pulsa **Publicar**.

Con esas reglas, cada usuario solo puede leer y escribir su documento `users/{uid}`. Todo lo demás queda cerrado.

## 5. Publicar en GitHub Pages

1. Sube `index.html` y `banco.js` a la raíz del repositorio (sustituye el `banco.js` anterior).
2. **Settings → Pages → Build and deployment → Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. Abre https://juangmedac.github.io/simulador-ujieres-ccyl/ y pulsa **Entrar con Google**.

## Qué se guarda en `users/{uid}`

| Campo | Contenido |
|---|---|
| `nombre`, `email` | Datos del opositor conectado |
| `q` | Por pregunta: `[aciertos, fallos, última vez (s), marcada 0/1]` |
| `ps` | Psicotécnico por tipo: `[aciertos, fallos, segundos]` |
| `hist` | Historial de notas (últimos 300 intentos) |
| `fi` | Fichas: 1 = la sé, 2 = a repasar |
| `falladas`, `marcadas` | Listas de ids de preguntas |
| `resumen` | Nivel de preparación, probabilidad de aprobar y de plaza, notas estimadas y mapa de calor por tema |
| `aj`, `dias`, `upd` | Ajustes, días de estudio (racha) y marca de tiempo |

Firestore guarda una copia local (persistencia sin conexión) y la app mantiene además una caché en `localStorage` con la clave `sim_ujieres_ccyl_2026_<uid>`, de modo que dos personas en el mismo dispositivo no se mezclan.

## Inicio de sesión en el móvil

La app usa `signInWithPopup`. Si el navegador bloquea la ventana, pasa a `signInWithRedirect`, y en el móvil se ofrece además el enlace «Entrar en esta misma página».

Ojo: Safari y algunas versiones de Chrome bloquean el almacenamiento de terceros, y el método por redirección puede fallar cuando la página (`github.io`) y `authDomain` (`firebaseapp.com`) son dominios distintos. Si os pasa, usad la ventana emergente, que funciona en todos ellos. La solución definitiva es servir la app desde Firebase Hosting o un dominio propio.

## Actualizar el banco

Las preguntas nuevas van en `banco.js`. Respeta el formato: `o[0]` es siempre la correcta y `ref` es obligatorio. El progreso de cada pregunta se identifica por su enunciado, así que si corriges el texto de una pregunta, su estadística empieza de cero.
