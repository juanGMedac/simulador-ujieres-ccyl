# Simulador · Ujieres Cortes de Castilla y León

Simulador de estudio **no oficial** para la oposición al Cuerpo Subalterno (Ujieres) de las Cortes de Castilla y León (convocatoria BOCCL n.º 43, de 8 de octubre de 2026).

**Web publicada:** https://juangmedac.github.io/simulador-ujieres-ccyl/

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La aplicación (ahora, una página provisional «En preparación») |
| `banco.js` | Banco de preguntas, psicotécnicos y fichas, con el formato de la sección 3 del prompt |
| `.nojekyll` | Indica a GitHub Pages que sirva los archivos tal cual, sin procesarlos |

## Cómo actualizar

1. En el repositorio: **Add file → Upload files**.
2. Arrastra el `index.html` y/o el `banco.js` nuevos (sustituyen a los anteriores).
3. **Commit changes**. La web se actualiza en uno o dos minutos.

## Requisitos para la app (para el chat que la genera)

- Dos archivos: `index.html` (la app) y `banco.js` (los datos), cargado con `<script src="./banco.js"></script>`.
- Rutas siempre relativas (`./`): la web se sirve desde `/simulador-ujieres-ccyl/`.
- Nada que dependa del entorno de Claude (`window.storage`, llamadas a Claude).
- Progreso en `localStorage` (con `try/catch`) más exportar/importar JSON. Si se añade sincronización entre dispositivos (Firebase), la configuración va en un bloque marcado al principio del script.
