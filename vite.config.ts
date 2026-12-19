/**
 * Vite configuration for MAXWISS.
 *
 * The configuration stays small because the template is a static site.
 * React support and Tailwind CSS are the only build integrations required.
 */
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Resolve the deployment base path.
 *
 * GitHub Pages serves project sites below a repository path, while local
 * development and most other static hosts serve from the domain root.
 */
const basePath = process.env.VITE_BASE_PATH ?? '/'

// Export the build configuration used by development, preview, and production.
export default defineConfig({
  // The base path keeps generated asset URLs valid on subpath deployments.
  base: basePath,

  // React transforms JSX and Tailwind processes the design system CSS.
  plugins: [react(), tailwindcss()],
})
