// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  runtimeConfig: {
     mongodbUri: process.env.MONGODB_URI,
    redisUrl: process.env.REDIS_URL,
    jwtAccessSecret: process.env.JWT_ACCESS_SECRET,
    jwtRefreshSecret: process.env.JWT_REFRESH_SECRET,
    public: {},
  },

// nitro: {
//     plugins: ["~/server/plugins/mongodb.ts"],
//   },
  
  // Auto-imports for server utils
  imports: {
    dirs: ["server/utils/**", "server/services/**"],
  },



});
