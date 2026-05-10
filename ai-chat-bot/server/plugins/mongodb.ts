import mongoose from "mongoose";
import { connectDB } from "../db/mongoose";

export default defineNitroPlugin(async (nitroApp) => {
  const config = useRuntimeConfig();
  console.log("connection mongo establising");
  try {
    // await mongoose.connect(config.mongodbUri);
    // console.log("MongoDB Connected Successfully");


 await connectDB();
    console.log(' Database initialized via Nitro Plugin');


  } catch (err) {
    console.log("MongoDB Connection Error", err);
  }
});
 

// import { connectDB } from "../db/mongoose";

// export default defineNitroPlugin(async (nitroApp) => {
//   try {
//     await connectDB();
//     console.log(' Database initialized via Nitro Plugin');
//   } catch (err: unknown) {
//     const message = err instanceof Error ? err.message : String(err);
//     console.error(' Critical: Database failed to connect on startup:', message);
//   }
// });
