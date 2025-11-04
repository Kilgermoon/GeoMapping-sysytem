// src/components/Sidebar.js
import React from "react";
import SearchBar from "./SearchBar";

const Sidebar = () => {
  return (
    <aside className="w-72 bg-gray-100 h-screen shadow-lg p-4 flex flex-col">
      <h2 className="text-lg font-bold mb-4 text-gray-700">Tools & Layers</h2>

      {/* Search component */}
      <SearchBar />

      <div className="mt-6">
        <h3 className="font-semibold mb-2 text-gray-600">Map Layers</h3>
        <ul className="space-y-2">
          <li><input type="checkbox" /> Forestry Zones</li>
          <li><input type="checkbox" /> Wildlife Areas</li>
          <li><input type="checkbox" /> Government Landmarks</li>
          <li><input type="checkbox" /> Historical Borders</li>
        </ul>
      </div>

      <div className="mt-auto pt-4 text-xs text-gray-500 border-t">
        © 2025 GeoMapping System
      </div>
    </aside>
  );
};

export default Sidebar;
