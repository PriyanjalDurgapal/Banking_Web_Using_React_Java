import { useState, useEffect, useRef } from "react";
import axios from "axios";
// import "./css/admin/AuthForm.css";

function CustomerLogin() {
  const [isLoginWithEmail, setIsLoginWithEmail] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const emailInputRef = useRef(null);

  // Corrected backend base URL
  const BASE_URL = "http://localhost:8080/api/auth/login";

  useEffect(() => {
    emailInputRef.current?.focus();
  }, []);

  // ✅ Email login handler
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setErrors({});
    setMessage("");

    if (!email.trim()) {
      setErrors({ email: "Email is required" });
      return;
    }

    if (!password.trim()) {
      setErrors({ password: "Password is required" });
      return;
    }

    setIsLoading(true);
    try {
      const res = await axios.post(
        `${BASE_URL}/email`,
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      const { token, message,id } = res.data;
    //   console.log(res.data);
    //   return;
      

      if (!token) {
        setMessage(message || "Login failed. Please try again.");
        return;
      }
      // console.log("Login response:", token);

      localStorage.setItem("token", token);
      localStorage.setItem("Id",id);
      localStorage.setItem("email",email);
      window.location.href = "/Customer/dashboard";
    } catch (err) {
      const errorMsg =
        typeof err.response?.data === "string"
          ? err.response.data
          : "An error occurred during login.";
      setMessage(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Send OTP handler
  const handleSendOtp = async () => {
    setErrors({});
    setMessage("");

    if (!phone.trim()) {
      setErrors({ phone: "Phone number is required" });
      return;
    }

    setIsLoading(true);
    try {
      const res = await axios.post(
        `${BASE_URL}/send-otp`,
        { phone },
        { headers: { "Content-Type": "application/json" } }
      );

      const msg = res.data;

      if (msg.toLowerCase().includes("admin not found")) {
        setMessage("Admin not found with this phone number.");
      } else if (msg.toLowerCase().includes("otp sent")) {
        setOtpSent(true);
        setMessage("OTP sent. Please enter it below.");
      } else {
        setMessage(msg);
      }
    } catch (err) {
      const errorMsg =
        typeof err.response?.data === "string"
          ? err.response.data
          : "Failed to send OTP. Please try again.";
      setMessage(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Verify OTP handler
  const handleVerifyOtp = async () => {
    setMessage("");
    setIsLoading(true);

    try {
      const res = await axios.post(
        `${BASE_URL}/verify-otp`,
        null,
        {
          params: {
            phone,
            otp,
          },
        }
      );

      const msg = res.data;

      if (msg.toLowerCase().includes("success")) {
        window.location.href = "/dashboard";
      } else {
        setMessage(msg);
      }
    } catch (err) {
      setMessage("OTP verification failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="parents">
      <div className="login-wrapper">
        <div className="floating-help">
          <button id="help">Need Help?</button>
        </div>

        <div className="form-header">
          <img src="logo.png" alt="Logo" className="form-logo" />
          <p className="form-subtitle">Please sign in to continue</p>
        </div>

        <div className="form-container" role="region" aria-labelledby="form-title">
          <h2 id="form-title">Customer Login</h2>

          <div className="form-toggle">
            <button
              type="button"
              className={isLoginWithEmail ? "active" : ""}
              onClick={() => {
                setIsLoginWithEmail(true);
                setMessage("");
                setOtpSent(false);
                setErrors({});
              }}
              aria-pressed={isLoginWithEmail}
            >
              Via Email
            </button>
            <button
              type="button"
              className={!isLoginWithEmail ? "active" : ""}
              onClick={() => {
                setIsLoginWithEmail(false);
                setMessage("");
                setErrors({});
              }}
              aria-pressed={!isLoginWithEmail}
            >
              Via Phone
            </button>
          </div>

          {isLoginWithEmail ? (
            <form className="form" onSubmit={handleEmailLogin} noValidate>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value.trim())}
                  required
                  aria-describedby="email-error"
                  ref={emailInputRef}
                />
                {errors.email && (
                  <p id="email-error" className="error-message">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  aria-describedby="password-error"
                />
                {errors.password && (
                  <p id="password-error" className="error-message">
                    {errors.password}
                  </p>
                )}
              </div>

              <button type="submit" disabled={isLoading}>
                {isLoading ? "Logging in..." : "Login"}
              </button>
            </form>
          ) : (
            <div className="form">
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.trim())}
                  required
                  aria-describedby="phone-error"
                />
                {errors.phone && (
                  <p id="phone-error" className="error-message">
                    {errors.phone}
                  </p>
                )}
              </div>

              {!otpSent ? (
                <button onClick={handleSendOtp} disabled={isLoading}>
                  {isLoading ? "Processing..." : "Send OTP / Login"}
                </button>
              ) : (
                <>
                  <div className="form-group">
                    <label htmlFor="otp">OTP</label>
                    <input
                      id="otp"
                      type="text"
                      placeholder="Enter OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.trim())}
                      required
                    />
                  </div>
                  <button onClick={handleVerifyOtp} disabled={isLoading}>
                    {isLoading ? "Verifying..." : "Verify OTP"}
                  </button>
                </>
              )}
            </div>
          )}

          {message && (
            <p
              className="message"
              aria-live="polite"
              style={{
                color:
                  message.toLowerCase().includes("fail") ||
                  message.toLowerCase().includes("invalid")
                    ? "#d32f2f"
                    : "#388e3c",
              }}
            >
              {message}
            </p>
          )}

          <div className="forgetpass">Forget Password</div>
        </div>
      </div>
    </div>
  );
}

export default CustomerLogin;
