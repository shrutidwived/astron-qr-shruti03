"use client";

import { useState } from "react";
import QRCode from "qrcode";

export default function Home() {
  const [text, setText] = useState("");
  const [qr, setQr] = useState("");

  const generateQR = async () => {
    try {
      const url = await QRCode.toDataURL(text);
      setQr(url);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "500px", margin: "auto" }}>
      <h1>QR Code Generator</h1>

      <input
        type="text"
        placeholder="http://localhost:3000L"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          fontSize: "16px",
          marginBottom: "20px",
        }}
         />

      <button
        onClick={generateQR}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          background: "black",
          color: "white",
          borderRadius: "6px",
        }}
      >
        Generate QR
      </button>

      {qr && (
        <div style={{ marginTop: "30px" }}>
          <img
            src={qr}
            alt="QR code"
            style={{ width: "250px", border: "1px solid #ddd", padding: "10px" }}
          />

          <a
            href={qr}
            download="qrcode.png"
            style={{
              display: "block",
              marginTop: "20px",
              background: "#0070f3",
              color: "white",
              padding: "10px",
              textAlign: "center",
              borderRadius: "6px",
            }}
          >
            Download QR
          </a>
        </div>
      )}
    </div>
  );
}