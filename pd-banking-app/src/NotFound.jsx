// NotFound.jsx
import { Link } from "react-router-dom";
import "./NotFound.css"; // Import external CSS (optional)

const NotFound = () => {
  const isLoggedIn = !!localStorage.getItem("token");

  return (
    <div className="notfound-container">
      <div className="notfound-card">
        <h1 className="notfound-code">404</h1>
        <h2 className="notfound-title">Page Not Found</h2>
        <p className="notfound-description">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="notfound-buttons">
          {isLoggedIn ? (
            <Link to="/admin/dashboard" className="notfound-btn">
              Go to Dashboard
            </Link>
          ) : (
            <Link to="/" className="notfound-btn">
              Back to Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotFound;
