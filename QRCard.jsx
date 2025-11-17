export default function QRCard({ qr }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 20, marginTop: 20 }}>
      <img src={qr.qrUrl} width="150" />
      <p>Code: {qr.code}</p>
      <p>URL: {qr.destination}</p>
    </div>
  );
}
