import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Remove token (or any auth-related storage)
    localStorage.removeItem("token");

    // Redirect to login page
    navigate("/", { replace: true });
  }, [navigate]);

  return <p>Logging out...</p>;
};

export default Logout;
