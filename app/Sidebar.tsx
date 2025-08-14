import React from 'react';
import {  FaHome, FaHashtag, FaBell, FaEnvelope, FaHandSparkles, FaBookmark, FaUsers, FaStar, FaShieldAlt, FaUser, FaEllipsisH } from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";

const sidebarItems = [
  { label: 'Home', icon: <FaHome size={24} /> },
  { label: 'Explore', icon: <FaHashtag size={24} /> },
  { label: 'Notifications', icon: <FaBell size={24} /> },
  { label: 'Messages', icon: <FaEnvelope size={24} /> },
  { label: 'Grok', icon: <FaHandSparkles size={24} /> },
  { label: 'Bookmarks', icon: <FaBookmark size={24} /> },
  { label: 'Communities', icon: <FaUsers size={24} /> },
  { label: 'Premium', icon: <FaStar size={24} /> },
  { label: 'Verified Orgs', icon: <FaShieldAlt size={24} /> },
  { label: 'Profile', icon: <FaUser size={24} /> },
  { label: 'More', icon: <FaEllipsisH size={24} /> },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col justify-between h-screen w-64 bg-black text-white p-4 border-r border-gray-800">
      <div>
        <div className="mb-8 flex items-start justify-start">
          <FaXTwitter size={32} />
        </div>
        <nav className="flex flex-col gap-2">
          {sidebarItems.map((item) => (
            <div key={item.label} className="flex items-center gap-4 px-4 py-2 rounded-full hover:bg-gray-900 cursor-pointer">
              {item.icon}
              <span className="text-lg font-medium">{item.label}</span>
            </div>
          ))}
        </nav>
        <button className="mt-6 w-full bg-white text-black font-bold py-3 rounded-full text-lg hover:bg-gray-200 transition">Post</button>
      </div>
      <div className="flex items-center gap-3 p-3 rounded-full hover:bg-gray-900 cursor-pointer">
        <FaUser size={40} />
        <div>
          <div className="font-semibold">Sagar Bisht</div>
          <div className="text-gray-400 text-sm">@LegasPole</div>
        </div>
      </div>
    </aside>
  );
} 