import React, { useState, useEffect } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCopy,
  faEye,
  faEyeSlash,
  faCreditCard,
  faCalendarAlt,
  faLock,
  faShieldAlt,
  faStar,
  faCheckCircle,
  faTimesCircle,
  faArrowUp,
  faGem,
  faCrown,
  faChessKing,
} from "@fortawesome/free-solid-svg-icons";
import "../css/customers/Card.css";

const Card = () => {
  const [showNumber, setShowNumber] = useState(false);
  const [showCVV, setShowCVV] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [upgradeMessage, setUpgradeMessage] = useState("");

  // ⭐ NEW — OTP STATES
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState("");

  const [card, setCard] = useState({
    holderName: "",
    cardNumber: "",
    maskedNumber: "",
    expiry: "",
    cvv: "",
    currentTier: "Silver",
    bankName: "MyBank",
  });

  const customerId = localStorage.getItem("Id");
  const token = localStorage.getItem("token");

  const maskCardNumber = (num) => {
    if (!num) return "";
    return "•••• •••• •••• " + num.slice(-4);
  };

  useEffect(() => {
    const fetchCardData = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/customer/${customerId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const c = res.data;

        setBalance(c.balance || 0);
        setIsBlocked(c.cardBlocked || false);

        setCard({
          holderName: c.fullName,
          cardNumber: c.debitCardNumber,
          maskedNumber: maskCardNumber(c.debitCardNumber),
          expiry: c.debitCardExpiryDate
            ? c.debitCardExpiryDate.substring(2, 7)
            : "NA",
          cvv: c.cardCVV || "",
          currentTier: c.cardTier || "Silver",
          bankName: "MyBank",
        });
      } catch {
        alert("Failed to load card data");
      } finally {
        setLoading(false);
      }
    };

    fetchCardData();
  }, [customerId, token]);

  // ⭐ NEW — SEND OTP BEFORE BLOCKING
  const requestOTP = async () => {
  try {
    const response = await axios.post(
      "http://localhost:8080/api/card/block/send-otp",
      { customerId },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setShowBlockModal(false);
    setShowOtpModal(true);
    alert("OTP sent to your registered mobile number");
  } catch (error) {
    const msg = error.response?.data?.message || error.message || "Failed to send OTP";
    alert(msg);  // Now shows real error!
  }
};

  // ⭐ NEW — VERIFY OTP AND BLOCK CARD
 const verifyOTP = async () => {
  try {
    const response = await axios.post(
      "http://localhost:8080/api/card/block/verify-otp",
      { customerId, otp },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setIsBlocked(true);
    setShowOtpModal(false);
    alert("Card blocked successfully!");
  } catch (error) {
    const msg = error.response?.data?.message || "Invalid or expired OTP";
    alert(msg);
  }
};

  // ⭐ UPDATED — BLOCK LOGIC
  const handleBlockToggle = () => {
    if (isBlocked) {
      // Unblock directly
      axios
        .post(
          "http://localhost:8080/api/card/unblock",
          { customerId },
          { headers: { Authorization: `Bearer ${token}` } }
        )
        .then(() => {
          setIsBlocked(false);
          alert("Card unblocked successfully");
        })
        .catch(() => alert("Failed to unblock"));
    } else {
      requestOTP(); // Request OTP BEFORE blocking
    }
  };

  const handleUpgrade = async (tier) => {
    const required = {
      Gold: 1000000,
      Platinum: 10000000,
      Black: 100000000,
    };

    if (balance < required[tier]) {
      setUpgradeMessage(
        `Need ₹${(required[tier] / 100000).toFixed(2)} Cr+ balance`
      );
      setTimeout(() => setUpgradeMessage(""), 4000);
      return;
    }

    if (window.confirm(`Upgrade to ${tier} Card?`)) {
      try {
        await axios.post(
          "http://localhost:8080/api/card/upgrade",
          { customerId, tier },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setCard({ ...card, currentTier: tier });
        alert(`${tier} Card activated!`);
      } catch {
        alert("Upgrade failed");
      }
    }
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    alert(`${type} copied!`);
  };

  if (loading) return <div className="loading">Loading card...</div>;

  return (
    <div className="virtual-card-page">
      <div className="page-content">
        <div className="virtual-card-header">
          <h2>
            <FontAwesomeIcon icon={faCreditCard} /> My Virtual Card
          </h2>
          <p>Tap card to flip • Secure & contactless</p>
        </div>

        <div className="main-sections">
          {/* LEFT section — unchanged */}
          <div className="left-section">
            <div className="card-container">
              <div
                className={`card-wrapper ${flipped ? "flipped" : ""}`}
                onClick={() => setFlipped(!flipped)}
              >
                {/* Card Front */}
                <div
                  className={`card-front tier-${card.currentTier.toLowerCase()}`}
                >
                  <div className="card-top">
                    <span className="bank-name">{card.bankName}</span>
                    <span className="card-tier">{card.currentTier} Card</span>
                  </div>

                  <div className="card-chip">
                    <div className="chip-lines"></div>
                  </div>

                  <div className="card-number">
                    {showNumber ? card.cardNumber : card.maskedNumber}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowNumber(!showNumber);
                      }}
                      className="toggle-btn"
                    >
                      <FontAwesomeIcon
                        icon={showNumber ? faEyeSlash : faEye}
                      />
                    </button>
                  </div>

                  <div className="card-details">
                    <div>
                      <p className="label">Card Holder</p>
                      <p className="value">{card.holderName}</p>
                    </div>

                    <div>
                      <p className="label">Expires</p>
                      <p className="value">{card.expiry}</p>
                    </div>
                  </div>

                  <div className="card-logo">VISA</div>
                  {isBlocked && <div className="blocked-overlay">BLOCKED</div>}
                </div>

                {/* BACK */}
                <div className="card-back">
                  <div className="magnetic-strip"></div>

                  <div className="signature-strip">
                    <span>Authorized Signature</span>
                  </div>

                  <div className="cvv-strip">
                    <span>CVV</span>

                    <div className="cvv-box">
                      {showCVV ? card.cvv : "•••"}

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowCVV(!showCVV);
                        }}
                        className="toggle-btn small"
                      >
                        <FontAwesomeIcon
                          icon={showCVV ? faEyeSlash : faEye}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Block / Unblock button */}
            <div className="block-btn-container">
              <button
                onClick={() => setShowBlockModal(true)}
                className={`block-btn ${isBlocked ? "unblock" : "block"}`}
              >
                <FontAwesomeIcon
                  icon={isBlocked ? faCheckCircle : faTimesCircle}
                />
                {isBlocked ? "Unblock Card" : "Block Card"}
              </button>
            </div>

            {/* Copy Buttons */}
            <div className="card-actions">
              <button
                onClick={() =>
                  copyToClipboard(
                    showNumber ? card.cardNumber : card.maskedNumber,
                    "Card Number"
                  )
                }
                className="copy-btn"
              >
                <FontAwesomeIcon icon={faCopy} /> Card Number
              </button>

              <button
                onClick={() => copyToClipboard(card.expiry, "Expiry")}
                className="copy-btn"
              >
                <FontAwesomeIcon icon={faCalendarAlt} /> Expiry
              </button>

              <button
                onClick={() =>
                  copyToClipboard(showCVV ? card.cvv : "•••", "CVV")
                }
                className="copy-btn"
              >
                <FontAwesomeIcon icon={faLock} /> CVV
              </button>
            </div>
          </div>

          {/* RIGHT section — unchanged */}
          <div className="right-section">
            <div className="upgrade-section">
              <h3>
                <FontAwesomeIcon icon={faArrowUp} className="upgrade-icon" />{" "}
                Upgrade Your Card
              </h3>

              <div className="upgrade-cards">
                {/* Gold */}
                <div
                  className={`upgrade-card ${
                    balance >= 1000000 ? "unlocked" : "locked"
                  } ${card.currentTier === "Gold" ? "active" : ""}`}
                >
                  <div className="upgrade-icon-wrapper gold">
                    <FontAwesomeIcon icon={faGem} />
                  </div>
                  <h4>Gold Card</h4>
                  <p>₹10 Lakh+ balance</p>

                  {balance >= 1000000 ? (
                    <button onClick={() => handleUpgrade("Gold")}>
                      Upgrade Now
                    </button>
                  ) : (
                    <span className="locked-text">Locked</span>
                  )}
                </div>

                {/* Platinum */}
                <div
                  className={`upgrade-card ${
                    balance >= 10000000 ? "unlocked" : "locked"
                  } ${card.currentTier === "Platinum" ? "active" : ""}`}
                >
                  <div className="upgrade-icon-wrapper platinum">
                    <FontAwesomeIcon icon={faCrown} />
                  </div>
                  <h4>Platinum Card</h4>
                  <p>₹1 Crore+ balance</p>

                  {balance >= 10000000 ? (
                    <button onClick={() => handleUpgrade("Platinum")}>
                      Upgrade Now
                    </button>
                  ) : (
                    <span className="locked-text">Locked</span>
                  )}
                </div>

                {/* Black */}
                <div
                  className={`upgrade-card ${
                    balance >= 100000000 ? "unlocked" : "locked"
                  } ${card.currentTier === "Black" ? "active" : ""}`}
                >
                  <div className="upgrade-icon-wrapper black">
                    <FontAwesomeIcon icon={faChessKing} />
                  </div>
                  <h4>Black Card</h4>
                  <p>₹10 Crore+ balance</p>

                  {balance >= 100000000 ? (
                    <button onClick={() => handleUpgrade("Black")}>
                      Upgrade Now
                    </button>
                  ) : (
                    <span className="locked-text">Locked</span>
                  )}
                </div>
              </div>

              {upgradeMessage && (
                <p className="upgrade-msg">{upgradeMessage}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="security-note">
        <FontAwesomeIcon icon={faShieldAlt} />
        <p>Your card is protected with 256-bit encryption. Never share CVV.</p>
      </div>

      {/* BLOCK CONFIRM MODAL */}
      {showBlockModal && (
        <div className="modal-overlay" onClick={() => setShowBlockModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Confirm Action</h3>
            <p>
              Are you sure you want to{" "}
              <strong>{isBlocked ? "unblock" : "block"}</strong> your card?
            </p>

            <div className="modal-actions">
              <button onClick={handleBlockToggle} className="confirm-btn">
                Yes, {isBlocked ? "Unblock" : "Block"}
              </button>

              <button
                onClick={() => setShowBlockModal(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ⭐ OTP MODAL */}
      {showOtpModal && (
        <div className="modal-overlay" onClick={() => setShowOtpModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Enter OTP</h3>
            <p>An OTP has been sent to your registered mobile number.</p>

            <input
              type="text"
              className="otp-input"
              maxLength="6"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit OTP"
            />

            <div className="modal-actions">
              <button onClick={verifyOTP} className="confirm-btn">
                Verify OTP
              </button>

              <button
                onClick={() => setShowOtpModal(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Card;
