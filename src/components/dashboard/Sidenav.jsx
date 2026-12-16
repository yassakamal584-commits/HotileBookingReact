import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidenav() {
  const sideNavbarLinks = [
    { name: 'dashboard', path: '/dashboard' },
    { name: 'Add Hotel', path: '/dashboard/add-hotel' },
    { name: 'Hotel List', path: '/dashboard/hotel-list' },
  ];

  return (
    <div className="w-16 md:w-64 border-r h-full text-base border-r-gray-300 pt-5 flex flex-col transition-all duration-500">
      {sideNavbarLinks.map((item, index) => (
        <NavLink
          key={item.path || index}
          to={item.path}
          end={item.path === '/dashboard'}
          className={({ isActive }) =>
            `px-4 md:px-10 py-2 mt-2 rounded ${
              isActive
                ? 'bg-[#f9db98] text-black font-semibold'
                : 'text-gray-500 hover:bg-gray-100'
            }`
          }
        >
          {item.name}
        </NavLink>
      ))}
    </div>
  );
}