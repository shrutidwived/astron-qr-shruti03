import db from "@/lib/db";
import QR from "@/models/QR";
import QRCode from "qrcode";
import { uploadToS3 } from "@/lib/s3";

export async function POST(req) {
  try {
    const { destination } = await req.json();

    const code = Math.random().toString(36).substring(2, 8);

    const qrBuffer = await QRCode.toBuffer(
      `${process.env.BASE_URL}/q/${code}`
    );

    const s3Url = await uploadToS3(qrBuffer, `${code}.png`);

    await QR.create({
      code,
      destination,
      qrUrl: s3Url,
    });

    return Response.json({
      success: true,
      code,
      qrImage: s3Url,
      shortUrl: `${process.env.BASE_URL}/q/${code}`
    });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
