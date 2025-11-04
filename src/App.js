// src/App.js
import React from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MapView from "./MapView";

function App() {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex-1">
          <MapView />
        </div>
      </div>
    </div>
  );
}

export default App;
