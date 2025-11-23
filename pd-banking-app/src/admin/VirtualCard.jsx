import React, { useEffect } from "react";
import "../css/admin/VirtualCard.css";
import Swal from "sweetalert2";

const formatCardNumber = (num) => {
  if (!num) return "XXXX XXXX XXXX XXXX";
  return num.toString().replace(/(\d{4})(?=\d)/g, "$1 ");
};

export default function VirtualCard({ name, cardNumber, validThru, onHide ,password}) {
useEffect(() => {
  if (password) {
    Swal.fire({
      title: `<span style="color:#00ffb3; font-weight:600;">Client Temporary Password</span>`,
      html: `
        <div style="
          font-size:1.4rem;
          color:#ffffff;
          margin-top:10px;
          background:rgba(25,25,25,0.6);
          padding:10px 18px;
          border:1px solid #00ffb3;
          border-radius:8px;
          display:inline-block;
          font-family:'Poppins',sans-serif;
        ">
          ${password}
        </div>
        <br/>
        <button id="copy-btn" style="
          background-color:#00ffb3;
          color:#000;
          border:none;
          border-radius:6px;
          padding:8px 16px;
          margin-top:15px;
          cursor:pointer;
          font-weight:600;
          font-family:'Poppins',sans-serif;
        ">
          Copy Password
        </button>
      `,
      background: "linear-gradient(135deg, #0a0a0a, #1b1b1b)",
      showConfirmButton: false,
      allowOutsideClick: true,
      width: "400px",
      customClass: {
        popup: "virtual-password-alert",
      },
      didOpen: () => {
        const btn = document.getElementById("copy-btn");
        btn.addEventListener("click", () => {
          navigator.clipboard.writeText(password);
          Swal.fire({
            icon: "success",
            title: "Copied!",
            text: "Password copied to clipboard.",
            background: "#111",
            color: "#00ffb3",
            confirmButtonColor: "#00ffb3",
          });
        });
      },
    });
  }
}, [password]);

  return (
    <div className="virtual-card-wrapper">
      <div className="virtual-card-box">
        <button className="close-button" onClick={onHide}>
          &times;
        </button>

        <div className="virtual-card">
          {/* Top Row: Chip + Contactless */}
          <div className="card-top-row">
            <img src="/logo.png" alt="chip" className="chip-logo" />
            <span className="contactless-icon">📶</span>
          </div>

          {/* Card Number */}
          <div className="card-number">{formatCardNumber(cardNumber)}</div>

          {/* Name + Valid Thru */}
          <div className="card-info">
            <div>
              <label>Card Holder</label>
              <p>{name || "JOHN SMITH"}</p>
            </div>
            <div>
              <label>Valid Thru</label>
              <p>{validThru || "MM/YY"}</p>
            </div>
          </div>

          {/* Logos */}
          <div className="card-logos">
            <img
              src="Visa-Logo-2006.png"
              alt="Visa"
              className="brand-logo"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png"
              alt="Mastercard"
              className="brand-logo"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
