// frontend/src/layouts/AdminLayout.jsx

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function AdminLayout({ children }) {
  return (
    <div style={{ display: "flex", height: "100vh", background: "#f0f2f5" }}>
      <Sidebar />

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Navbar />

        <div style={{ padding: "30px", overflowY: "auto" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
