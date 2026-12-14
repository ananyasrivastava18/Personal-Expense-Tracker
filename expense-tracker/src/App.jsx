import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div>
      <Navbar />

      <div style={{ display: "flex", gap: "30px" }}>
        <Sidebar />
        <Dashboard />
      </div>
    </div>
  );
}

export default App;