import mongoose from "mongoose";

export default defineNitroPlugin(async (nitroApp) => {
  const config = useRuntimeConfig();

  try {
    await mongoose.connect(config.mongodbUri);
    console.log("MongoDB Connected Successfully");
  } catch (err) {
    console.log("MongoDB Connection Error", err);
  }
});
