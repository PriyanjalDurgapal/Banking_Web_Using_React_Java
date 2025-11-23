import React, { useContext } from "react";
import { Outlet } from "react-router-dom";

import Header from "../Header";
import { AuthContext } from "../authcheck/AuthContext";
import CustomerSidebar from "./CustomerSidebar";

export default function CustomerLayout() {
  const { user, loading } = useContext(AuthContext);
  const [isOpen, setIsOpen] = React.useState(true);

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h3>Checking authentication...</h3>
      </div>
    );
  }

  if (!user) {
    return null; // user will be redirected by Axios interceptor
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f0f0f0", color: "#222" }}>
      <div
        style={{
          width: isOpen ? "224px" : "64px",
          transition: "width 0.3s ease",
          backgroundColor: "#fff",
          borderRight: "1px solid #ccc",
        }}
      >
        <CustomerSidebar isOpen={isOpen} setIsOpen={setIsOpen} />
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Header />
        <div style={{ padding: "24px", flexGrow: 1, overflowY: "auto" }}>
          <Outlet context={{ isOpen, setIsOpen, message: user.email }} />
        </div>
      </div>
    </div>
  );
}
