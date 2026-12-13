import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// "base" es la carpeta (ruta) donde vivirá el sitio en internet.
// - Si el repositorio se llama ChrisBermudezR.github.io  -> base = '/'
// - Si el repositorio se llama, por ejemplo, "portafolio"  -> base = '/portafolio/'
// El flujo de GitHub Actions (.github/workflows/deploy.yml) calcula este valor
// automáticamente y lo pasa en la variable BASE_PATH. En tu computador se usa '/'.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/',
})
