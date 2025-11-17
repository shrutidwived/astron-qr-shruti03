import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGO_URI;

if (!global._mongoose) {
  global._mongoose = mongoose.connect(MONGODB_URI);
}

export default global._mongoose;
