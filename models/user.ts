import { Schema, models, model } from "mongoose";

const UserSchema = new Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    // index: { unique: true, sparse: true },
  },
});

function getFields(schema: any) {
  return Object.keys(schema.paths).filter((p) => !["_id", "__v"].includes(p));
}

function arraysEqual(a: string[], b: string[]) {
  const setA = new Set(a);
  const setB = new Set(b);

  if (setA.size !== setB.size) return false;

  for (const item of setA) {
    if (!setB.has(item)) return false;
  }

  return true;
}

if (process.env.NODE_ENV === "development") {
  // Check existing model
  const existingUserModel = models.User as any;

  const desiredFields = getFields(UserSchema);
  const existingFields = existingUserModel
    ? getFields(existingUserModel.schema)
    : [];

  const shouldRecompile =
    !existingUserModel || !arraysEqual(desiredFields, existingFields);

  console.log("desired:", desiredFields);
  console.log("existing:", existingFields);
  console.log("recompile:", shouldRecompile);

  // Force reset if schema mismatch detected
  if (shouldRecompile) {
    delete models.User;
  }
}

export const User = models.User || model("User", UserSchema);
