
# Campus Virtual del Profe Fiori - Prototipo (Frontend)

Este paquete contiene el archivo `src/App.jsx` con el prototipo React del *Campus Virtual del Profesor Nicolás Fiori*.

**Importante:** esto es un prototipo frontend que guarda datos en `localStorage` (para pruebas locales). Para usarlo en producción necesitás un backend (para almacenar usuarios, contraseñas seguras y registros). Más abajo explico cómo desplegar rápidamente en Vercel para probar.

## Contenido del ZIP
- src/App.jsx  -> Componente React principal (prototipo)
- README.md    -> Este archivo

## Cómo probarlo rápido (opción recomendada: Vite)
1. Instalá Node.js (recomendado 18+).  
2. Abrí una terminal y creá un proyecto Vite React:
   ```
   npm create vite@latest mi-campus -- --template react
   cd mi-campus
   ```
3. Reemplazá el archivo `src/App.jsx` con el contenido de `src/App.jsx` que está en este ZIP.  
4. Ejecutá:
   ```
   npm install
   npm run dev
   ```
   Abrí el link que muestra la terminal (ej. http://localhost:5173) y verás el prototipo.

## Despliegue rápido en Vercel (para que tengas un link público)
1. Creá una cuenta gratuita en https://vercel.com (podés usar GitHub/GitLab).  
2. Subí el proyecto a un repositorio (GitHub) — o desde Vercel elegí "Import Project" y conectá tu repo.  
3. Vercel detecta automáticamente un proyecto React/Vite. Botón Deploy.  
4. Vercel te dará un link público (ej: https://mi-campus.vercel.app). Ese link será tu página disponible en Internet.

## Notas y siguientes pasos
- Actualmente los datos se guardan en `localStorage`. Para que sea una plataforma real:
  - Implementar backend (Node/Express o Firebase) con base de datos (Postgres, MySQL o Firebase).
  - Implementar autenticación segura (hash de contraseñas).
  - Guardar y proteger los exámenes y resultados.
  - Integrar el logo en `public/logo.png` y ajustar estilos.
- Si querés, yo puedo preparar también:
  - El backend básico con endpoints para usuarios, exámenes y envíos, listo para desplegar en Railway/Render.
  - O un repositorio completo y un ZIP con todo listo para subir a Vercel (frontend) + Railway (backend).

--- 
Si querés que yo genere ahora el ZIP con estos archivos para que lo descargues y lo uses, ya lo dejé listo y podés descargarlo desde el enlace abajo.
