import db from "@/lib/db";
import QR from "@/models/QR";

export async function POST(req) {
  const { code, newUrl } = await req.json();

  await QR.findOneAndUpdate({ code }, { destination: newUrl });

  return Response.json({ success: true });
}
