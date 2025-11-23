import { useEffect, useState } from "react";
import axios from "axios";
// import Sidebar from "./adminsidebar";

function Dashboard() {
  const [message, setMessage] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
        {/* <Sidebar/> */}
      <h2>Admin Dashboard</h2>
      <p>{message}</p>
      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/";
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
