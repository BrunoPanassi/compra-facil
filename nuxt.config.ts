import { defineNuxtConfig } from "nuxt/config";
import { transformAssetUrls } from 'vite-plugin-vuetify'

export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ['@/assets/css/main.css'],
  modules: ['vuetify-nuxt-module', '@pinia/nuxt', '@nuxt/fonts', '@nuxtjs/leaflet'],
  build: {
    transpile: ['vuetify', 'lodash-es']
  },
  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },
  runtimeConfig: {
    useSql: process.env.PRIVATE_USE_SQL,
    openStreetMapUrl: process.env.PRIVATE_OPENSTREETMAP_URL,
    googleMapsUrl: process.env.PRIVATE_GOOGLEMAPS_URL,
    useGoogleMapsSearchAddress: process.env.PRIVATE_USE_GOOGLEMAPS_SEARCH_ADDRESS,
    supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
    public: {
      useLeafletUI: process.env.PRIVATE_USE_LEAFLET_UI,
      supabaseUrl: process.env.NUXT_PUBLIC_SUPABASE_URL,
      supabaseAnonKey: process.env.NUXT_PUBLIC_SUPABASE_ANON_KEY
    },
  }
});
