import React from "react";

export default function Header() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#fff",
        borderBottom: "1px solid #ccc",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          src="/logo.png"
          alt="Logo"
          style={{ height: "40px", marginRight: "10px" }}
        />
        <span style={{ fontWeight: "bold", fontSize: "18px" }}>
          My Banking Dashboard
        </span>
      </div>

      <nav>
        <a href="/about" style={{ marginRight: "15px", color: "#333" }}>
          Home
        </a>
        <a href="/help" style={{ marginRight: "15px", color: "#333" }}>
          Help
        </a>
        <a href="/about" style={{ marginRight: "15px", color: "#333" }}>
          About Us
        </a>
      </nav>

      <button
        onClick={handleLogout}
        style={{
          backgroundColor: "#007BFF",
          border: "none",
          color: "white",
          padding: "8px 15px",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
}
