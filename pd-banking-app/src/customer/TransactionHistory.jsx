import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FaMoneyBill, FaExchangeAlt, FaClock } from "react-icons/fa";
import "../css/customers/TransactionHistory.css";

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const customerId = localStorage.getItem("Id");

  useEffect(() => {
    if (!customerId) return;
    const token = localStorage.getItem("token");

    axios
      .get(`http://localhost:8080/api/transactions/history/${customerId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setTransactions(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [customerId]);

  return (
    <motion.div
      className="history-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="history-header">
        <FaClock className="header-icon" />
        <h2>Transaction History</h2>
      </div>

      {loading ? (
        <div className="skeleton-list">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton-item" />
          ))}
        </div>
      ) : transactions.length === 0 ? (
        <p className="empty-msg">No transactions yet.</p>
      ) : (
        <div className="history-list">
          {transactions.map((tx, i) => (
            <motion.div
              key={i}
              className={`history-item ${tx.status.toLowerCase()}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <div className="history-left">
                <div className="icon-wrap">
                  {tx.type === "BILL" ? (
                    <FaMoneyBill color="#27ae60" />
                  ) : (
                    <FaExchangeAlt color="#2980b9" />
                  )}
                </div>
                <div className="tx-info">
                  <p className="desc">{tx.description}</p>
                  <small>{new Date(tx.date).toLocaleString()}</small>
                </div>
              </div>
              <div className="history-right">
                <strong className="amount">
                  {tx.type === "BILL" ? "-" : "+"}₹
                  {tx.amount.toLocaleString()}
                </strong>
                <span className={`status ${tx.status.toLowerCase()}`}>
                  {tx.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default TransactionHistory;
