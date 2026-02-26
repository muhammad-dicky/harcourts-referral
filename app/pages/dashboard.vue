<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-6xl mx-auto space-y-6">
      
      <div class="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm">
        <div>
          <h1 class="text-2xl font-bold text-gray-800">Ambassador Dashboard</h1>
          <p class="text-gray-500">Selamat datang kembali! Tier Anda: <span class="font-bold text-yellow-600">BRONZE</span></p>
        </div>
        <button @click="logout" class="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-100 transition">
          Logout
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
          <p class="text-sm text-gray-500 font-medium">Total Klik Link</p>
          <p class="text-3xl font-bold text-gray-800 mt-2">0</p>
        </div>
        <div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-orange-500">
          <p class="text-sm text-gray-500 font-medium">Total Leads Masuk</p>
          <p class="text-3xl font-bold text-gray-800 mt-2">0</p>
        </div>
        <div class="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
          <p class="text-sm text-gray-500 font-medium">Sukses Terjual (Point)</p>
          <p class="text-3xl font-bold text-gray-800 mt-2">0</p>
        </div>
      </div>

      <div class="bg-white rounded-xl shadow-sm overflow-hidden">
        <div class="p-6 border-b border-gray-100">
          <h2 class="text-lg font-bold text-gray-800">Properti untuk Dibagikan</h2>
          <p class="text-sm text-gray-500">Bagikan link di bawah ini. ID referral Anda otomatis terpasang.</p>
        </div>
        
        <div class="p-6">
          <div class="space-y-4">
            <div class="flex flex-col md:flex-row justify-between items-center p-4 border rounded-lg hover:bg-gray-50 transition">
              <div>
                <h3 class="font-semibold text-gray-800">Freehold Luxury Bali Villa - Canggu</h3>
                <a href="https://harcourtspurbabali.com/property/freehold-luxury-bali-villa-sale-canggu/" target="_blank" class="text-sm text-blue-500 hover:underline">
                  Lihat properti asli
                </a>
              </div>
              <div class="mt-4 md:mt-0 flex gap-2 w-full md:w-auto">
                <button 
                  @click="copyReferralLink('https://harcourtspurbabali.com/property/freehold-luxury-bali-villa-sale-canggu/')"
                  class="flex-1 md:flex-none bg-gray-900 hover:bg-gray-800 text-white px-5 py-2 rounded-lg text-sm font-medium transition"
                >
                  Copy Referral Link
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
const supabase = useSupabaseClient()
const user = useSupabaseUser()

const logout = async () => {
  await supabase.auth.signOut()
  navigateTo('/login')
}

const copyReferralLink = async (originalUrl) => {
  if (!user.value) return
  
  // Format URL + Parameter Referral
  const referralUrl = `${originalUrl}?ref=${user.value.id}`
  
  try {
    await navigator.clipboard.writeText(referralUrl)
    alert('Link berhasil di-copy!\n\n' + referralUrl)
  } catch (err) {
    console.error('Gagal copy text: ', err)
  }
}
</script>