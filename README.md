# Sitio web personal · Christian Bermúdez-Rivas

Sitio hecho con **React + Vite**, con paleta azul, listo para publicarse gratis en **GitHub Pages**.
Reemplaza (cuando tú decidas) al sitio Jekyll de la carpeta `ChrisBermudezR.github.io`, que **no se tocó**.

---

## 1. ¿Qué hay en cada carpeta?

| Archivo / carpeta | Para qué sirve | ¿Lo editas? |
|---|---|---|
| `src/data/cv.js` | **Todo el contenido del CV**: perfil, experiencia, publicaciones, conferencias… | ✅ Sí, es el principal |
| `src/posts/*.md` | Entradas del blog (Markdown, como en Jekyll o R Markdown) | ✅ Sí |
| `public/images/` | Fotos e imágenes (tu foto es `Perfil_Github.png`) | ✅ Si cambias fotos |
| `public/files/` | PDF descargables (CV, resume, artículos de prensa) | ✅ Al actualizar el CV |
| `src/styles.css` | Colores y diseño (los colores están arriba, en `:root`) | Opcional |
| `src/components/`, `src/pages/` | Código React | Solo si quieres aprender |
| `.github/workflows/deploy.yml` | Publica el sitio automáticamente en GitHub | ❌ No |

---

## 2. Preparar Ubuntu (WSL) — solo la primera vez

Tu Ubuntu tiene Node.js 18, que es muy viejo para este proyecto (Vite pide 20.19 o más).
Instala la versión LTS con **nvm** (un administrador de versiones de Node, parecido a conda para Python).
Abre la terminal de Ubuntu y ejecuta, uno por uno:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
```

Cierra la terminal y ábrela de nuevo. Luego:

```bash
nvm install --lts
node -v     # debe mostrar v24 o más
npm -v
```

> Si `git` te pide nombre y correo la primera vez:
> `git config --global user.name "chrisbermudezr"` y `git config --global user.email "tu-correo"`.

### Consejo de velocidad (opcional pero recomendado)

WSL trabaja mucho más rápido con archivos dentro de Linux que en el disco `D:`.
Puedes copiar el proyecto a tu carpeta de Ubuntu:

```bash
cp -r /mnt/d/CV_Latex/sitio-web-react ~/sitio-web-react
cd ~/sitio-web-react
```

O trabajar directo en el disco D: (más lento, pero funciona):

```bash
cd /mnt/d/CV_Latex/sitio-web-react
```

---

## 3. Ver el sitio en tu computador

Dentro de la carpeta del proyecto:

```bash
rm -rf node_modules   # solo la primera vez en WSL (se instalaron desde Windows)
npm install           # descarga las librerías (solo la primera vez o si cambia package.json)
npm run dev           # inicia el sitio de prueba
```

Abre en el navegador de Windows la dirección que aparece (normalmente **http://localhost:5173**).
Cada vez que guardes un archivo, la página se actualiza sola. Para detenerlo: `Ctrl + C`.

### Si el navegador dice que no encuentra localhost (WSL)

1. Revisa que `npm run dev` siga corriendo en la terminal y que muestre algo como:

   ```
   VITE v8.x  ready
   ➜  Local:   http://localhost:5173/
   ➜  Network: http://172.xx.xx.xx:5173/
   ```

   Si en vez de eso aparece un error, casi siempre es porque Node es viejo: `node -v` debe decir v20.19 o más (ver sección 2).
2. Prueba en el navegador de Windows la dirección de la línea **Network** (`http://172.xx.xx.xx:5173/`). Esa siempre funciona desde WSL.
3. Si quieres que `localhost` funcione siempre, crea en Windows el archivo `C:\Users\<tu-usuario>\.wslconfig` con:

   ```
   [wsl2]
   networkingMode=mirrored
   ```

   y en PowerShell ejecuta `wsl --shutdown`; luego abre Ubuntu de nuevo.

---

## 4. Publicar en GitHub Pages

Hay dos caminos. **Recomiendo empezar con la Opción A**, porque no toca tu sitio actual.

### Opción A — Probar en un repositorio nuevo (sitio actual intacto)

1. En GitHub crea un repositorio vacío, por ejemplo **`portafolio`** (sin README).
2. En la terminal, dentro de la carpeta del proyecto:

   ```bash
   git init -b main          # (si la carpeta aún no es un repositorio)
   git add .
   git commit -m "Primera versión del sitio en React"
   git remote add origin https://github.com/ChrisBermudezR/portafolio.git
   git push -u origin main
   ```

3. En GitHub, entra al repositorio → **Settings** → **Pages** → en *Build and deployment*, *Source*, elige **GitHub Actions**.
4. Ve a la pestaña **Actions**: verás el proceso "Publicar en GitHub Pages". Cuando tenga ✅ (1–2 minutos), tu sitio estará en:
   **https://chrisbermudezr.github.io/portafolio/**

### Opción B — Reemplazar tu sitio principal (chrisbermudezr.github.io)

Cuando estés satisfecho con la versión de prueba:

1. Haz una copia de seguridad del sitio Jekyll (ya la tienes en `D:\CV_Latex\ChrisBermudezR.github.io` y en el historial de git).
2. Sube este proyecto al repositorio `ChrisBermudezR.github.io` (por ejemplo, a una rama nueva y luego reemplazando `main`), y en **Settings → Pages** elige **GitHub Actions** como *Source*.
3. El flujo detecta solo que el repositorio se llama `*.github.io` y publica en **https://chrisbermudezr.github.io/**.

> Puedes pedirle a Claude que haga este paso contigo; es el único que cambia tu sitio público actual.

### Actualizar el sitio después

Cada vez que cambies algo:

```bash
git add .
git commit -m "Actualizo publicaciones"
git push
```

GitHub vuelve a construir y publicar el sitio solo.

---

## 5. Tareas comunes

**Agregar una publicación:** abre `src/data/cv.js`, busca `export const publicaciones` y copia una línea existente:

```js
{ tipo: 'articulo', anio: 2026, cita: 'Autor, A., **Bermúdez-Rivas, C.** (2026). Título. *Revista*, 1(1), 1–10.', url: 'https://doi.org/...' },
```

`tipo` puede ser `'articulo'`, `'libro'` o `'datos'`. `**texto**` = negrita, `*texto*` = cursiva.

**Nueva entrada de blog:** crea `src/posts/2026-12-20-mi-entrada.md`:

```markdown
---
title: 'Título de la entrada'
date: 2026-12-20
tags:
  - Ciencia de datos
  - Conservación
---

Texto en **Markdown**. Las imágenes van en `public/images/` y se usan así:
![Descripción](/images/mi-imagen.png)
```

También puedes exportar un R Markdown o un Jupyter Notebook a Markdown y pegarlo aquí.

**Actualizar el CV en PDF:** reemplaza `public/files/CV_Bermudez.pdf` y `public/files/Resume_Bermudez.pdf` (mismo nombre).

**Cambiar colores:** en `src/styles.css`, edita las variables `--azul-...` al inicio.

---

## 6. Comandos útiles

| Comando | Qué hace |
|---|---|
| `npm install` | Instala las librerías |
| `npm run dev` | Sitio de prueba con recarga automática |
| `npm run build` | Crea la versión final en la carpeta `dist/` |
| `npm run preview` | Muestra la versión final (`dist/`) en tu navegador |
