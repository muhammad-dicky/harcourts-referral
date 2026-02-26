<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-white px-4">
    <div class="text-center max-w-2xl">
      <h1 class="text-5xl font-extrabold text-gray-900 mb-6">
        Harcourts Referral Program
      </h1>
      <p class="text-lg text-gray-600 mb-8 leading-relaxed">
        Bergabunglah menjadi Ambassador Harcourts. Bagikan properti premium kami dan dapatkan reward eksklusif mulai dari voucher spa, *staycation* di hotel bintang 5, hingga liburan ke luar negeri!
      </p>
      
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <NuxtLink 
          to="/register" 
          class="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
        >
          Daftar Sekarang
        </NuxtLink>
        <NuxtLink 
          to="/login" 
          class="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg border border-blue-200 hover:bg-blue-50 transition-colors"
        >
          Login
        </NuxtLink>
      </div>
    </div>
  </div>
</template>