import mongoose from "mongoose";

const QRSchema = new mongoose.Schema({
  code: { type: String, unique: true },
  destination: String,
  qrUrl: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.QR || mongoose.model("QR", QRSchema);
