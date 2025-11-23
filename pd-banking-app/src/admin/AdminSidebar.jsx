import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faChevronDown,
  faChevronUp,
} from "@fortawesome/free-solid-svg-icons";
import { AiFillCaretLeft } from "react-icons/ai";
import "./sidebar.css"; 

export default function AdminSidebar({ isOpen, setIsOpen }) {
  const [dropdown, setDropDown] = useState(false);
  const location = useLocation();

  const menuItems = [
    { name: "Home", icon: <FontAwesomeIcon icon={faHouse} />, path: "/" },
    {
      name: "A/c management",
      icon: "💼",
      subMenu: [
        { name: "Add New Customer", path: "/admin/addcustomer" },
        { name: "Show All Customers", path: "/admin/ShowAllCustomers" },
        { name: "Close Account", path: "/CloseAccount" },
      ],
    },
    { name: "About", icon: "📄", path: "/about" },
    { name: "Contact", icon: "📞", path: "/contact" },
    { name: "Settings", icon: "⚙️", path: "/settings" },
  ];

  return (
    <div className="sidebar-container">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="toggle-btn"
        aria-label="Toggle Sidebar"
        style={{
          alignSelf: isOpen ? "flex-end" : "center",
        }}
      >
        {isOpen ? <AiFillCaretLeft style={{ width: "30px" ,color: "white" }} /> : <span>⮞</span>}
      </button>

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
                  onClick={() => setDropDown(!dropdown)}
                  className="dropdown-header"
                >
                  <span className="icon">{item.icon}</span>
                  {isOpen && (
                    <>
                      <span>{item.name}</span>
                      <FontAwesomeIcon
                        icon={dropdown ? faChevronUp : faChevronDown}
                        className="dropdown-icon"
                      />
                    </>
                  )}
                </li>
                {dropdown &&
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
