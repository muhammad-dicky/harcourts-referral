<template>
  <div class="flex min-h-screen items-center justify-center bg-gray-50 px-4">
    <div class="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Gabung Ambassador</h1>
        <p class="text-sm text-gray-500 mt-2">Daftar untuk mulai membagikan referral</p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-gray-700">Nama Lengkap</label>
          <input v-model="name" type="text" required class="mt-1 block w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Email</label>
          <input v-model="email" type="email" required class="mt-1 block w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Password</label>
          <input v-model="password" type="password" required class="mt-1 block w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
        </div>

        <div v-if="errorMessage" class="p-3 bg-red-50 text-red-600 text-sm rounded-lg text-center">
          {{ errorMessage }}
        </div>

        <button 
          type="submit" 
          :disabled="loading"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex justify-center items-center disabled:opacity-70"
        >
          <span v-if="loading">Memproses...</span>
          <span v-else>Daftar Sekarang</span>
        </button>
      </form>

      <div class="mt-6 text-center text-sm text-gray-600">
        Sudah punya akun? <NuxtLink to="/login" class="text-blue-600 hover:underline font-medium">Login di sini</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
const supabase = useSupabaseClient()
const email = ref('')
const password = ref('')
const name = ref('')

const loading = ref(false)
const errorMessage = ref('')

const handleRegister = async () => {
  loading.value = true
  errorMessage.value = ''

  // 1. Daftar ke Supabase Auth
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: email.value,
    password: password.value,
  })

  if (authError) {
    errorMessage.value = 'Gagal mendaftar: ' + authError.message
    loading.value = false
    return
  }

  // 2. Simpan data pelengkap ke database Prisma kita
  if (authData.user) {
    try {
      await $fetch('/api/users/sync', {
        method: 'POST',
        body: { id: authData.user.id, email: email.value, name: name.value }
      })
      
      // Berhasil sinkronisasi, langsung tembak ke dashboard
      navigateTo('/dashboard')
    } catch (err) {
      errorMessage.value = 'Gagal menyimpan profil ke database utama.'
      console.error(err)
    }
  }
  
  loading.value = false
}
</script>