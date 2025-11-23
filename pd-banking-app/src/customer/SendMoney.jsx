import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaSpinner,
  FaMoneyCheckAlt,
  FaMobileAlt,
  FaLightbulb,
  FaTv,
  FaTint,
  FaWifi,
} from "react-icons/fa";
import "../css/customers/SendMoney.css";

const SendMoney = () => {
  const [senderCard, setSenderCard] = useState("");
  const [receiverCard, setReceiverCard] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState(""); // mobile, dth, electricity, etc.
  const [formData, setFormData] = useState({});
  const token = localStorage.getItem("token");
  const customerId = localStorage.getItem("Id");

  // ---------------- LOAD CUSTOMER CARD ----------------
  useEffect(() => {
    if (!token) {
      setStatus("warning");
      setMessage("⚠️ Please login first to continue.");
      return;
    }

    setLoading(true);
    axios
      .get("http://localhost:8080/api/customer/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setSenderCard(res.data.debitCardNumber))
      .catch(() => {
        setStatus("error");
        setMessage("Failed to load your card details.");
      })
      .finally(() => setLoading(false));
  }, [token]);

  // ---------------- MONEY TRANSFER ----------------
  const handleTransfer = (e) => {
    e.preventDefault();
    if (!receiverCard || !amount || amount <= 0) {
      setStatus("warning");
      setMessage("Please enter valid receiver card and amount.");
      return;
    }
    setLoading(true);
    axios
      .post(
        "http://localhost:8080/api/customer/transfer",
        { receiverCard, amount: parseFloat(amount) },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => {
        setStatus("success");
        setMessage("💸 Transfer successful!");
        setReceiverCard("");
        setAmount("");
      })
      .catch((err) => {
        const errorMsg =
          err.response?.data?.message || err.response?.data || "Transaction failed.";
        setStatus("error");
        setMessage(errorMsg);
      })
      .finally(() => setLoading(false));
  };

  const renderStatusIcon = () => {
    switch (status) {
      case "success":
        return <FaCheckCircle color="#2ecc71" size={28} />;
      case "error":
        return <FaTimesCircle color="#e74c3c" size={28} />;
      case "warning":
        return <FaTimesCircle color="#f1c40f" size={28} />;
      default:
        return null;
    }
  };

  // ---------------- SERVICES ----------------
  const services = [
    { name: "Mobile Recharge", icon: <FaMobileAlt />, type: "mobile" },
    { name: "Electricity Bill", icon: <FaLightbulb />, type: "electricity" },
    { name: "Water Bill", icon: <FaTint />, type: "water" },
    { name: "DTH Recharge", icon: <FaTv />, type: "dth" },
    { name: "Wi-Fi Payment", icon: <FaWifi />, type: "wifi" },
  ];

  const openForm = (type) => {
    setFormType(type);
    setFormData({});
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setFormData({});
  };

  // ---------------- SUBMIT BILL PAYMENT ----------------
  const handleBillSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:8080/api/bills/pay",
        { serviceType: formType, ...formData, customerId},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data.message || `${formType} payment successful.`);
      closeForm();
    } catch (err) {
      console.error("Bill payment error:", err);
      alert(err.response?.data || "Payment failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- DYNAMIC FORM RENDER ----------------
  const renderFormFields = () => {
    switch (formType) {
      case "mobile":
        return (
          <>
            <label>Mobile Number</label>
            <input
              type="text"
              placeholder="Enter mobile number"
              value={formData.mobileNumber || ""}
              onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
            />
            <label>Service Provider</label>
            <select
              value={formData.provider || ""}
              onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
            >
              <option value="">Select Provider</option>
              <option value="Airtel">Airtel</option>
              <option value="Jio">Jio</option>
              <option value="VI">VI</option>
              <option value="BSNL">BSNL</option>
            </select>
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter name"
              value={formData.name || ""}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <label>Amount</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={formData.amount || ""}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            />
          </>
        );

      case "dth":
        return (
          <>
            <label>DTH Account Number</label>
            <input
              type="text"
              placeholder="Enter DTH subscriber ID"
              value={formData.accountNumber || ""}
              onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
            />
            <label>Operator</label>
            <select
              value={formData.provider || ""}
              onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
            >
              <option value="">Select Operator</option>
              <option value="Tata Play">Tata Play</option>
              <option value="Airtel DTH">Airtel DTH</option>
              <option value="Dish TV">Dish TV</option>
              <option value="Sun Direct">Sun Direct</option>
            </select>
            <label>Amount</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={formData.amount || ""}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            />
          </>
        );

      case "electricity":
        return (
          <>
            <label>Consumer Number</label>
            <input
              type="text"
              placeholder="Enter consumer number"
              value={formData.consumerNumber || ""}
              onChange={(e) => setFormData({ ...formData, consumerNumber: e.target.value })}
            />
            <label>Electricity Board</label>
            <select
              value={formData.provider || ""}
              onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
            >
              <option value="">Select Board</option>
              <option value="Adani Electricity">Adani Electricity</option>
              <option value="Tata Power">Tata Power</option>
              <option value="BSES Rajdhani">BSES Rajdhani</option>
            </select>
            <label>Amount</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={formData.amount || ""}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            />
          </>
        );

      case "water":
        return (
          <>
            <label>Consumer Number</label>
            <input
              type="text"
              placeholder="Enter consumer number"
              value={formData.consumerNumber || ""}
              onChange={(e) => setFormData({ ...formData, consumerNumber: e.target.value })}
            />
            <label>Water Board</label>
            <select
              value={formData.provider || ""}
              onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
            >
              <option value="">Select Board</option>
              <option value="Delhi Jal Board">Delhi Jal Board</option>
              <option value="BMC Water">BMC Water</option>
              <option value="Hyderabad Water Board">Hyderabad Water Board</option>
            </select>
            <label>Amount</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={formData.amount || ""}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            />
          </>
        );

      case "wifi":
        return (
          <>
            <label>Connection ID</label>
            <input
              type="text"
              placeholder="Enter Wi-Fi account ID"
              value={formData.connectionId || ""}
              onChange={(e) => setFormData({ ...formData, connectionId: e.target.value })}
            />
            <label>Provider</label>
            <select
              value={formData.provider || ""}
              onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
            >
              <option value="">Select Provider</option>
              <option value="Jio Fiber">Jio Fiber</option>
              <option value="Airtel Xstream">Airtel Xstream</option>
              <option value="ACT Fibernet">ACT Fibernet</option>
            </select>
            <label>Amount</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={formData.amount || ""}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            />
          </>
        );

      default:
        return null;
    }
  };

  // ---------------- RENDER ----------------
  return (
    <div className="banking-container">
      {/* LEFT PANEL: Send Money */}
      <motion.div
        className="send-money-wrapper"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="send-money-card">
          <h2 className="send-title">
            <FaMoneyCheckAlt /> Send Money
          </h2>
          <form onSubmit={handleTransfer}>
            <div className="input-group">
              <label>Your Debit Card</label>
              <input type="text" value={senderCard} readOnly />
            </div>
            <div className="input-group">
              <label>Receiver's Card</label>
              <input
                type="text"
                value={receiverCard}
                onChange={(e) => setReceiverCard(e.target.value)}
                placeholder="Enter receiver's card"
              />
            </div>
            <div className="input-group">
              <label>Amount</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
              />
            </div>
            <button className="transfer-btn" disabled={loading}>
              {loading ? <FaSpinner className="spin" /> : "Transfer"}
            </button>
          </form>
          {message && (
            <div className={`status-message ${status}`}>
              {renderStatusIcon()} <span>{message}</span>
            </div>
          )}
        </div>
      </motion.div>

      {/* RIGHT PANEL: Services */}
      <motion.div
        className="right-panel"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="panel-title">Recharge & Pay Bills</h2>
        <div className="services-grid">
          {services.map((s, i) => (
            <motion.div
              key={i}
              className="service-card"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => openForm(s.type)}
            >
              <div className="service-icon">{s.icon}</div>
              <p>{s.name}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* MODAL */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            className="recharge-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="recharge-form"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h3>{formType.toUpperCase()} Payment</h3>
              <form onSubmit={handleBillSubmit}>{renderFormFields()}</form>
              <div className="modal-actions">
                <button onClick={handleBillSubmit} disabled={loading}>
                  {loading ? "Processing..." : "Pay Now"}
                </button>
                <button className="cancel-btn" onClick={closeForm}>
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SendMoney;
