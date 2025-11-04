// src/components/SearchBar.js
import React, { useState } from "react";

const SearchBar = () => {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    alert(`Searching for: ${query}`);
    // Later we’ll connect this to OpenStreetMap or Google API
  };

  return (
    <div className="flex flex-col">
      <input
        type="text"
        placeholder="Search a city..."
        className="border rounded-md p-2 mb-2 text-sm"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        onClick={handleSearch}
        className="bg-blue-600 text-white rounded-md py-2 text-sm hover:bg-blue-700"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
