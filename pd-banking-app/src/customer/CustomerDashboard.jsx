import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMoneyBillWave,
  faCreditCard,
  faLandmark,
  faHandshake,
  faArrowRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import "../css/customers/dashboard.css";

function CustomerDashboard() {
  const [message, setMessage] = useState("");
  const [user, setUser] = useState("");
  const [balance, setBalance] = useState(0);
  const [loanCount, setLoanCount] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const transactionsSectionRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const Id = localStorage.getItem("Id");

    if (!token || !Id) {
      window.location.href = "/";
      return;
    }

    const fetchCustomerData = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/api/customer/${Id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = res.data;
        setUser(data.name);
        setBalance(data.balance);
        setLoanCount(data.activeLoans || 0);
        setMessage("Welcome to your account dashboard!");

        const txnRes = await axios.get(
          `http://localhost:8080/api/transactions/history/${Id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setTransactions(txnRes.data || []);
      } catch (err) {
        console.error("Error fetching data:", err);
        if (err.response?.status === 403 || err.response?.status === 401) {
          alert("Session expired. Please log in again.");
          localStorage.clear();
          window.location.href = "/";
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCustomerData();
  }, []);

  // Fade effect on transactions scroll
  useEffect(() => {
    const section = transactionsSectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      if (section.scrollTop > 30) {
        section.classList.add("scrolled");
      } else {
        section.classList.remove("scrolled");
      }
    };

    section.addEventListener("scroll", handleScroll);
    return () => section.removeEventListener("scroll", handleScroll);
  }, [transactions]);

  const scrollToTransactions = () => {
    transactionsSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  if (loading) return <p className="loading-text">Loading dashboard...</p>;

  return (
    <div className="dashboard-wrapper">
      {/* Main Scrollable Content Area */}
      <div className="dashboard-main-content">
        {/* Welcome + Cards + Actions in one scrollable block */}
        <div className="dashboard-upper-section">
          <div className="dashboard-header">
            <h2>Welcome, {user}</h2>
            <p>{message}</p>
          </div>

          <div className="summary-cards">
            <div className="card">
              <FontAwesomeIcon icon={faMoneyBillWave} className="card-icon" />
              <h3>Available Balance</h3>
              <p>₹ {balance.toLocaleString()}</p>
            </div>
            <div className="card">
              <FontAwesomeIcon icon={faCreditCard} className="card-icon" />
              <h3>Active Cards</h3>
              <p>2 Linked Cards</p>
            </div>
            <div className="card">
              <FontAwesomeIcon icon={faLandmark} className="card-icon" />
              <h3>Accounts</h3>
              <p>1 Savings • 1 Current</p>
            </div>
            <div className="card">
              <FontAwesomeIcon icon={faHandshake} className="card-icon" />
              <h3>Active Loans</h3>
              <p>{loanCount}</p>
            </div>
          </div>

          <div className="quick-actions">
            <button className="action-btn">Transfer Money</button>
            <button className="action-btn">Pay Bill</button>
            <button className="action-btn">Apply Loan</button>
            <button className="action-btn">Manage Cards</button>
            <button onClick={scrollToTransactions} className="action-btn">
              View Transactions
            </button>
          </div>
        </div>

        {/* Fixed Height Transactions Section */}
        <div className="transactions-section" ref={transactionsSectionRef}>
          <h3>Recent Transactions</h3>
          <div className="table-container">
            <table className="transactions-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Type</th>
                  <th>Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                {transactions.length > 0 ? (
                  transactions.map((txn, index) => (
                    <tr key={index}>
                      <td>{txn.date || txn.transactionDate || "—"}</td>
                      <td>{txn.description || txn.desc || "—"}</td>
                      <td
                        className={
                          txn.type === "Credit" || txn.type === "CREDIT"
                            ? "credit-text"
                            : "debit-text"
                        }
                      >
                        {txn.type?.toUpperCase()}
                      </td>
                      <td>₹ {txn.amount?.toLocaleString() || "0"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="no-data">
                      No transactions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Logout Button - Sticky at bottom */}
      <div className="logout-container">
        <button
          className="logout-btn"
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
        >
          <FontAwesomeIcon icon={faArrowRightFromBracket} /> Logout
        </button>
      </div>
    </div>
  );
}

export default CustomerDashboard;