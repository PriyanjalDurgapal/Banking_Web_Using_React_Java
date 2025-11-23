import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faMoneyBillTransfer,
  faClockRotateLeft,
  faCreditCard,
  faUserCircle,
  faLock,
  faGear,
  faChartPie,
  faChevronDown,
  faChevronUp,
  faHandshake,
  faMessage,
} from "@fortawesome/free-solid-svg-icons";
import { AiFillCaretLeft } from "react-icons/ai";
import "../admin/sidebar.css"; 

export default function CustomerSidebar({ isOpen, setIsOpen }) {
  const [dropdown, setDropDown] = useState(false);
  const location = useLocation();

  // 🏦 Customer Panel Menu Items
  const menuItems = [
    { name: "Dashboard", icon: <FontAwesomeIcon icon={faHouse} />, path: "/customer/dashboard" },
    {
      name: "Accounts",
      icon: <FontAwesomeIcon icon={faChartPie} />,
      subMenu: [
        { name: "My Accounts", path: "/customer/accounts" },
        { name: "Account Details", path: "/customer/account-details" },
      ],
    },
    {
      name: "Transfers",
      icon: <FontAwesomeIcon icon={faMoneyBillTransfer} />,
      subMenu: [
        { name: "Send Money", path: "/customer/transfer" },
        { name: "Beneficiaries", path: "/customer/beneficiaries" },
      ],
    },
    { name: "Transactions", icon: <FontAwesomeIcon icon={faClockRotateLeft} />, path: "/customer/history" },
    { name: "Cards", icon: <FontAwesomeIcon icon={faCreditCard} />, path: "/customer/card" },
    {
      name: "Loans",
      icon: <FontAwesomeIcon icon={faHandshake} />,
      subMenu: [
        { name: "Apply Loan", path: "/customer/apply-loan" },
        { name: "Loan Status", path: "/customer/loan-status" },
      ],
    },
    { name: "Profile", icon: <FontAwesomeIcon icon={faUserCircle} />, path: "/customer/profile" },
    { name: "Security", icon: <FontAwesomeIcon icon={faLock} />, path: "/customer/security" },
    { name: "Settings", icon: <FontAwesomeIcon icon={faGear} />, path: "/customer/settings" },
    { name: "Support", icon: <FontAwesomeIcon icon={faMessage} />, path: "/customer/support" },
  ];

  return (
    <div className="sidebar-container">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="toggle-btn"
        aria-label="Toggle Sidebar"
        style={{
          alignSelf: isOpen ? "flex-end" : "center",
        }}
      >
        {isOpen ? (
          <AiFillCaretLeft style={{ width: "30px", color: "white" }} />
        ) : (
          <span>⮞</span>
        )}
      </button>

      {/* Menu List */}
      <ul className="menu-list">
        {menuItems.map((item, index) => (
          <React.Fragment key={index}>
            {!item.subMenu ? (
              <li>
                <Link
                  to={item.path}
                  className={`menu-item ${
                    location.pathname === item.path ? "active" : ""
                  }`}
                >
                  <span className="icon">{item.icon}</span>
                  {isOpen && <span>{item.name}</span>}
                </Link>
              </li>
            ) : (
              <>
                <li
                  onClick={() => setDropDown(dropdown === index ? false : index)}
                  className="dropdown-header"
                >
                  <span className="icon">{item.icon}</span>
                  {isOpen && (
                    <>
                      <span>{item.name}</span>
                      <FontAwesomeIcon
                        icon={dropdown === index ? faChevronUp : faChevronDown}
                        className="dropdown-icon"
                      />
                    </>
                  )}
                </li>
                {dropdown === index &&
                  isOpen &&
                  item.subMenu.map((sub, subIndex) => (
                    <li key={subIndex} className="submenu">
                      <Link
                        to={sub.path}
                        className={`submenu-item ${
                          location.pathname === sub.path ? "active" : ""
                        }`}
                      >
                        {sub.name}
                      </Link>
                    </li>
                  ))}
              </>
            )}
          </React.Fragment>
        ))}
      </ul>
    </div>
  );
}
