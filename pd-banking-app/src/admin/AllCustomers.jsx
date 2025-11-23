import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/admin/CustomerTable.css";

export default function AllCustomers({ isOpen }) {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [showAddBalance, setShowAddBalance] = useState(false);
  const [balanceAmount, setBalanceAmount] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:8080/api/customers", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setCustomers(res.data);
        setFilteredCustomers(res.data);
      })
      .catch((err) => console.error("Error fetching customers:", err));
  }, []);

  //handle search
  useEffect(() => {
    const term = searchTerm.toLowerCase();
    const filtered = customers.filter(
      (c) =>
        c.fullName?.toLowerCase().includes(term) ||
        c.phone?.toString().includes(term) ||
        c.id?.toString().includes(term)
    );
    setFilteredCustomers(filtered);
  }, [searchTerm, customers]);

  const handleShowMore = (customer) => {
    setSelectedCustomer(customer);
    setShowModal(true);
  };

  const handleDeleteClick = (customer) => {
    setCustomerToDelete(customer);
    setDeleteConfirm(true);
  };

  const confirmDelete = () => {
    const token = localStorage.getItem("token");
    axios
      .delete(`http://localhost:8080/api/customers/${customerToDelete.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        setCustomers(customers.filter((c) => c.id !== customerToDelete.id));
        setFilteredCustomers(filteredCustomers.filter((c) => c.id !== customerToDelete.id));
        setDeleteConfirm(false);
        setCustomerToDelete(null);
      })
      .catch((err) => {
        console.error("Error deleting customer:", err);
        alert("Failed to delete customer.");
      });
  };

  const handleAddBalance = () => {
    if (!balanceAmount || isNaN(balanceAmount) || balanceAmount <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    const token = localStorage.getItem("token");

    axios
      .post(
        `http://localhost:8080/api/customers/${selectedCustomer.id}/add-balance`,
        { amount: parseFloat(balanceAmount) },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((res) => {
        alert("Balance added successfully!");
        setShowAddBalance(false);
        setBalanceAmount("");
        setSelectedCustomer(res.data); // assuming backend returns updated customer
      })
      .catch((err) => {
        console.error("Error adding balance:", err);
        alert("Failed to add balance.");
      });
  };

  return (
    <div className={`customer-container ${isOpen ? "sidebar-open" : "sidebar-closed"}`}>
      <div className="header-section">
        <h2 className="table-title">📋 All Customers</h2>
        <p className="table-subtitle">Search, view, and manage customer records</p>
      </div>

      {/* 🔍 Search bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by ID, name, or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="custom-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>City</th>
              <th>Company</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((cust) => (
                <tr key={cust.id}>
                  <td>{cust.id}</td>
                  <td>{cust.fullName}</td>
                  <td>{cust.email}</td>
                  <td>{cust.phone}</td>
                  <td>{cust.city}</td>
                  <td>{cust.companyName}</td>
                  <td className="action-buttons">
                    <button className="btn-show" onClick={() => handleShowMore(cust)}>
                      View
                    </button>
                    <button className="btn-delete" onClick={() => handleDeleteClick(cust)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="empty-message">
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Customer Details Modal */}
      {showModal && selectedCustomer && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h4>Customer Details</h4>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              {Object.entries(selectedCustomer).map(([key, value]) => (
                <div className="modal-row" key={key}>
                  <strong>{key.replace(/_/g, " ").toUpperCase()}:</strong>
                  <span>{value || "—"}</span>
                </div>
              ))}

              {/* 🆕 Add Balance Section */}
              {!showAddBalance ? (
                <button className="btn-add-balance" onClick={() => setShowAddBalance(true)}>
                  ➕ Add Balance
                </button>
              ) : (
                <div className="add-balance-form">
                  <input
                    type="number"
                    placeholder="Enter amount"
                    value={balanceAmount}
                    onChange={(e) => setBalanceAmount(e.target.value)}
                  />
                  <button className="btn-confirm" onClick={handleAddBalance}>Confirm</button>
                  <button className="btn-cancel" onClick={() => setShowAddBalance(false)}>
                    Cancel
                  </button>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn-close" onClick={() => setShowModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="modal-overlay">
          <div className="modal-content warning">
            <div className="modal-header">
              <h4>⚠️ Confirm Deletion</h4>
              <button className="modal-close" onClick={() => setDeleteConfirm(false)}>×</button>
            </div>
            <div className="modal-body">
              <p>
                Are you sure you want to delete <b>{customerToDelete?.fullName}</b>?
              </p>
              <p className="warning-text">This action cannot be undone.</p>
            </div>
            <div className="modal-footer">
              <button className="btn-close" onClick={() => setDeleteConfirm(false)}>Cancel</button>
              <button className="btn-delete-confirm" onClick={confirmDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
