import React from 'react';
import { FaBox, FaHome, FaTable } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    const menuItems = [
        { name: "Dashboard", path: "/", icon: <FaHome /> },
        { name: "Categories", path: "/categories", icon: <FaTable /> },
        { name: "Products", path: "/products", icon: <FaBox /> },
       
    ];

    return (
        <div className="d-flex flex-column vh-100 bg-dark text-white p-3" style={{ width: '250px' }}>
            {/* Logo / Title */}
            <div className="mb-4 border-bottom pb-2">
                <h5 className="d-none d-md-block fw-bold">Inventory MS</h5>
                {/* <h5 className="d-md-none fw-bold">Inventory Management System</h5> */}
            </div>

            {/* Menu Items */}
            <ul className="nav nav-pills flex-column mb-auto">
                {menuItems.map((item) => (
                    <li key={item.name} className="nav-item">
                        <NavLink
                            to={item.path}
                            className={({ isActive }) =>
                                `nav-link d-flex align-items-center text-white ${isActive ? 'active bg-secondary' : 'text-white'}`
                            }
                        >
                            <span className="me-2">{item.icon}</span>
                            <span>{item.name}</span>

                            {/* <span className="d-none d-md-inline">{item.name}</span> */}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Sidebar;
