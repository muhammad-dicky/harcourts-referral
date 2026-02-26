export default defineNuxtRouteMiddleware(async (to, from) => {
  const user = useSupabaseUser()

  if (!user.value && (to.path.startsWith('/dashboard') || to.path.startsWith('/admin'))) {
    return navigateTo('/login')
  }

  if (user.value && (to.path === '/login' || to.path === '/register')) {
    try {
      // Tambahkan type <{ role: string }> di sini
      const userData = await $fetch<{ role: string }>(`/api/users/${user.value.id}`)
      
      if (userData?.role === 'ADMIN') {
        return navigateTo('/admin')
      }
      return navigateTo('/dashboard')
    } catch (error) {
      console.error('Gagal mengambil data role user')
      return navigateTo('/dashboard')
    }
  }
})