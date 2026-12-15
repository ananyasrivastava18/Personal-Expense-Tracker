
import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="app">
      <Navbar />

      <div className="app-layout">
        <Sidebar
          activePage={activePage}
          onNavigate={setActivePage}
        />

        <main className="main-content">
          {activePage === "dashboard" && <Dashboard />}
          {activePage === "analytics" && <Analytics />}
        </main>
      </div>
    </div>
  );
}

export default App;
