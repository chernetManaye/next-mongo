import mongoose from "mongoose";

mongoose.set("autoIndex", process.env.NODE_ENV === "development");

const cached = global._mongoose ?? {
  conn: null,
  promise: null,
};

if (!global._mongoose) {
  global._mongoose = cached;
}

let hasSyncedIndexes = false;

export async function connectMongoose(): Promise<typeof mongoose> {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(process.env.MONGODB_URI!)
      .then(async (m) => {
        // Run only once in production when explicitly enabled
        if (
          process.env.NODE_ENV === "production" &&
          process.env.RUN_INDEX_SYNC === "true" &&
          !hasSyncedIndexes
        ) {
          try {
            console.log("Syncing database indexes...");
            await m.connection.syncIndexes();
            hasSyncedIndexes = true;
            console.log("Index sync completed successfully");
          } catch (error) {
            console.error("Index sync failed:", error);
            // Don't throw - allow app to continue
          }
        }

        return m;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

if (
  process.env.NODE_ENV === "production" &&
  process.env.NEXT_PHASE !== "phase-production-build"
) {
  await connectMongoose();
}
