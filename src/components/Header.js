// src/components/Header.js
import React from "react";

const Header = () => {
  return (
    <header className="bg-blue-700 text-white px-6 py-3 flex items-center justify-between shadow-lg">
      <h1 className="text-xl font-semibold">🌍 Historical Geo-Mapping Dashboard</h1>
      <div className="text-sm">Powered by React + Leaflet + Supabase</div>
    </header>
  );
};

export default Header;
