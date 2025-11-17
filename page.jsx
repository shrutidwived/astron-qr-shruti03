import db from "@/lib/db";
import QR from "@/models/QR";

export default async function Page({ params }) {
  // Connect DB
  await db();

  // Find QR based on folder param
  const data = await QR.findOne({ code: params.code });

  if (!data) {
    return <h1>QR Not Found</h1>;
  }

  return (
    <>
      {/* Auto Redirect HTML meta tag */}
      <meta httpEquiv="refresh" content={`0; url=${data.destination}`} />
      <p>Redirecting...</p>
    </>
  );
}
