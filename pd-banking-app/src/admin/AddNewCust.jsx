import React, { useState, useEffect, useRef } from "react";
import api from "../authcheck/api";
import VirtualCard from "./VirtualCard";
import { FaUser, FaPlus } from "react-icons/fa";
import "../css/admin/AddCust.css";
import { useOutletContext } from "react-router-dom";
import Swal from "sweetalert2";
/* -------------------------------------------------------------
   Initial form data
   ------------------------------------------------------------- */
const initialFormData = {
  fullName: "",
  dob: "",
  gender: "",
  phone: "",
  email: "",
  street: "",
  city: "",
  state: "",
  zip: "",
  country: "",
  companyName: "",
  position: "",
  businessPhone: "",
  businessEmail: "",
  preferredContact: "",
  notes: "",
  customerId: "",
  dateRegistered: "",
  salesRep: "",
  contactSource: "",
};

export default function AddCustomer() {
  const { isOpen } = useOutletContext();
  const [formData, setFormData] = useState(initialFormData);
  const [customerData, setCustomerData] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);

  /* -------------------------------------------------------------
     Steps definition
     ------------------------------------------------------------- */
  const steps = [
    { title: "Personal Information", component: "personalInfo" },
    { title: "Contact Information", component: "contactInfo" },
    { title: "Business Details", component: "businessInfo" },
    { title: "Preferences & Notes", component: "preferencesInfo" },
  ];

useEffect(() => {
  if (customerData?.password) {
    Swal.fire({
      title: "Temporary Password",
      text: customerData.password,
      icon: "info",
      confirmButtonText: "OK",
      confirmButtonColor: "#198754", // Bootstrap green
      background: "#1f1f1f",
      color: "#fff",
    });
  }
}, [customerData]);

  /* -------------------------------------------------------------
     Input change handler
     ------------------------------------------------------------- */
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  /* -------------------------------------------------------------
     Step validation
     ------------------------------------------------------------- */
  const validateStep = () => {
    switch (currentStep) {
      case 0: // Personal Info
        return formData.fullName.trim() && formData.dob.trim() && formData.gender.trim();
      case 1: // Contact Info
        return (
          formData.phone.trim() &&
          formData.email.trim() &&
          formData.street.trim() &&
          formData.city.trim() &&
          formData.state.trim() &&
          formData.zip.trim() &&
          formData.country.trim()
        );
      case 2: // Business Info
        return formData.companyName.trim() && formData.position.trim();
      case 3: // Preferences
        return formData.preferredContact.trim();
      default:
        return true;
    }
  };

  /* -------------------------------------------------------------
     Form submission
     ------------------------------------------------------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep()) {
      alert("Please fill all required fields before submitting.");
      return;
    }

    try {
      const response = await api.post("/api/customers", formData);
      if (response.data) {
        // console.log(response.data);
        
        setCustomerData(response.data);
        setFormData(initialFormData);
        setCurrentStep(0);
      }
    } catch (error) {
      console.error("Error adding customer:", error);
      alert("Error adding customer!");
    }
  };

  /* -------------------------------------------------------------
     Navigation
     ------------------------------------------------------------- */
  const nextStep = () => {
    if (!validateStep()) {
      alert("Please fill all required fields before moving to the next step.");
      return;
    }
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  /* -------------------------------------------------------------
     Close custom overlay
     ------------------------------------------------------------- */
  const closeOverlay = () => setCustomerData(null);

  /* -------------------------------------------------------------
     Render step content
     ------------------------------------------------------------- */
  const renderStepContent = () => {
    switch (steps[currentStep].component) {
      case "personalInfo":
        return (
          <div className="row g-3" id="lablles">
            <div className="col-md-6">
              <label className="form-label">
                Full Name <span className="text-danger">*</span>
              </label>
              <input
                name="fullName"
                className="form-control"
                placeholder="Enter full name"
                onChange={handleChange}
                value={formData.fullName}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">
                Date of Birth <span className="text-danger">*</span>
              </label>
              <input
                type="date"
                name="dob"
                className="form-control"
                onChange={handleChange}
                value={formData.dob}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">
                Gender <span className="text-danger">*</span>
              </label>
              <select
                name="gender"
                className="form-select"
                onChange={handleChange}
                value={formData.gender}
              >
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
                <option>Prefer not to say</option>
              </select>
            </div>
          </div>
        );

      case "contactInfo":
        return (
          <div className="row g-3" id="lablles">
            <div className="col-md-6">
              <label className="form-label">
                Phone <span className="text-danger">*</span>
              </label>
              <input
                name="phone"
                className="form-control"
                placeholder="+91 99999 99999"
                onChange={handleChange}
                value={formData.phone}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">
                Email <span className="text-danger">*</span>
              </label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="example@email.com"
                onChange={handleChange}
                value={formData.email}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">
                Street Address <span className="text-danger">*</span>
              </label>
              <input
                name="street"
                className="form-control"
                onChange={handleChange}
                value={formData.street}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">
                City <span className="text-danger">*</span>
              </label>
              <input
                name="city"
                className="form-control"
                onChange={handleChange}
                value={formData.city}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">
                State <span className="text-danger">*</span>
              </label>
              <input
                name="state"
                className="form-control"
                onChange={handleChange}
                value={formData.state}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">
                Zip Code <span className="text-danger">*</span>
              </label>
              <input
                name="zip"
                className="form-control"
                onChange={handleChange}
                value={formData.zip}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">
                Country <span className="text-danger">*</span>
              </label>
              <input
                name="country"
                className="form-control"
                onChange={handleChange}
                value={formData.country}
              />
            </div>
          </div>
        );

      case "businessInfo":
        return (
          <div className="row g-3" id="lablles">
            <div className="col-md-6">
              <label className="form-label">
                Company Name <span className="text-danger">*</span>
              </label>
              <input
                name="companyName"
                className="form-control"
                onChange={handleChange}
                value={formData.companyName}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">
                Position <span className="text-danger">*</span>
              </label>
              <input
                name="position"
                className="form-control"
                onChange={handleChange}
                value={formData.position}
              />
            </div>
          </div>
        );

      case "preferencesInfo":
        return (
          <div className="row g-3" id="lablles">
            <div className="col-md-6">
              <label className="form-label">
                Preferred Contact Method <span className="text-danger">*</span>
              </label>
              <select
                name="preferredContact"
                className="form-select"
                onChange={handleChange}
                value={formData.preferredContact}
              >
                <option value="">Select</option>
                <option>Phone</option>
                <option>Email</option>
                <option>Mail</option>
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label">Notes</label>
              <textarea
                name="notes"
                className="form-control"
                rows="3"
                onChange={handleChange}
                value={formData.notes}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  /* -------------------------------------------------------------
     JSX
     ------------------------------------------------------------- */
  return (
    <>
      {/* ---------- Main Form ---------- */}
      <div
        className={`container-fluid addcustomer-container ${
          isOpen ? "sidebar-open" : "sidebar-closed"
        }`}
      >
        <div className="row justify-content-center" id="main-container">
          <div className="col-12">
            <div className="card mt-1 mb-1">
              <div className="card-header custom-header d-flex justify-content-center align-items-center">
                <div className="custom-logo-container">
                  <img src="/logo.png" alt="PD Logo" className="pd-logo-styled" />
                </div>
                <div className="d-flex align-items-center">
                  <FaUser className="me-2 text-white" />
                  <h3 className="mb-0 text-white">New Customer Registration</h3>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="card-body p-0">
                  <div className="scrollable-form p-4">
                    <h5 className="section-title">{steps[currentStep].title}</h5>
                    {renderStepContent()}
                  </div>
                </div>

                <div className="card-footer form-footer">
                  {currentStep > 0 && (
                    <button
                      type="button"
                      className="btn btn-secondary me-2"
                      id="back-btn"
                      onClick={prevStep}
                    >
                      Back
                    </button>
                  )}
                  {currentStep < steps.length - 1 ? (
                    <button type="button" className="btn btn-primary" onClick={nextStep}>
                      Next
                    </button>
                  ) : (
                    <button type="submit" className="btn btn-success">
                      <FaPlus className="me-2" />
                      Submit
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Custom Centered Virtual Card Overlay ---------- */}
      {customerData && (
        <div className="virtual-card-overlay" onClick={closeOverlay}>
          <div className="virtual-card-popup" onClick={(e) => e.stopPropagation()}>
            {/* <button className="close-button" onClick={closeOverlay}>
              ×
            </button> */}
         
          

            <VirtualCard
              name={customerData.fullName}
              cardNumber={customerData.debitCardNumber}
              validThru={
                customerData.debitCardExpiryDate
                  ? customerData.debitCardExpiryDate.slice(2, 7).replace("-", "/")
                  : ""
              }
              onHide={closeOverlay}
              password={customerData.password}
            />
          </div>
        </div>
      )}
    </>
  );
}