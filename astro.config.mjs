// @ts-check
import { defineConfig } from 'astro/config'
import react from '@astrojs/react'

// Astro bygger siderne som statisk HTML (hurtigt, godt til SEO).
// React bruges kun til de "øer", der skal være interaktive.
export default defineConfig({
  integrations: [react()],

  // Gamle adresser, der stadig skal virke. "Almindeligt ophold" hedder nu
  // "Basisophold", så den gamle side sender videre til den nye.
  // status 301 = "flyttet permanent" – videresendelsen sker med det samme.
  redirects: {
    '/ophold/almindeligt': {
      status: 301,
      destination: '/ophold/basisophold',
    },
  },
})
