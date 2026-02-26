// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  
  modules: [
    '@nuxtjs/supabase',
    '@nuxtjs/tailwindcss'
  ],
 supabase: {
    // Mematikan redirect otomatis bawaan modul agar kita bisa atur routing role manual
    redirect: false,
    types:''
  }
})
