
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("Dashboard");
  const navigate = useNavigate();

  const menuItems = [
    "Dashboard",
    "Manage Employees",
    "Leave Requests",
    "Leave Records",
    "Leave Policies",
    "Reports & Analytics",
    "Notifications",
  ];

  const renderContent = () => {
    switch (activeSection) {
      case "Dashboard":
        return (
          <>
            <h2>Dashboard Overview</h2>
            <p>Welcome Admin! Here is your organisation summary.</p>

            <div className="admin-dashboard-cards">
              <div className="admin-dashboard-card">
                <h3>Total Employees</h3>
                <p>50</p>
              </div>

              <div className="admin-dashboard-card">
                <h3>Pending Requests</h3>
                <p>8</p>
              </div>

              <div className="admin-dashboard-card">
                <h3>Approved Leaves</h3>
                <p>25</p>
              </div>

              <div className="admin-dashboard-card">
                <h3>Rejected Leaves</h3>
                <p>3</p>
              </div>
            </div>

            <h3>Recent Leave Requests</h3>
            <div className="admin-content-card">
              <p>Recent employee leave requests will appear here.</p>
            </div>
          </>
        );

      case "Manage Employees":
        return (
          <>
            <h2>Manage Employees</h2>
            <p>View and manage employee information.</p>

            <div className="admin-content-card">
              <input
                type="text"
                placeholder="Search employees by name or email"
              />

              <p>Employee records will appear here.</p>
            </div>
          </>
        );

      case "Leave Requests":
        return (
          <>
            <h2>Leave Requests</h2>
            <p>Review employee leave applications.</p>

            <div className="admin-content-card">
              <p>Pending leave requests will appear here.</p>

              <div className="admin-request-actions">
                <button type="button" className="admin-approve-button">
                  Approve
                </button>

                <button type="button" className="admin-reject-button">
                  Reject
                </button>
              </div>
            </div>
          </>
        );

      case "Leave Records":
        return (
          <>
            <h2>Leave Records</h2>
            <div className="admin-content-card">
              <p>Organisation-wide leave records will appear here.</p>
            </div>
          </>
        );

      case "Leave Policies":
        return (
          <>
            <h2>Leave Policies</h2>
            <p>Manage organisation leave policies.</p>

            <div className="admin-content-card">
              <p>Casual Leave: 12 days</p>
              <p>Sick Leave: 10 days</p>
              <p>Annual Leave: 15 days</p>
              <p>Unpaid Leave: Based on approval</p>
            </div>
          </>
        );

      case "Reports & Analytics":
        return (
          <>
            <h2>Reports & Analytics</h2>
            <div className="admin-content-card">
              <p>Monthly leave statistics and reports will appear here.</p>
            </div>
          </>
        );

      case "Notifications":
        return (
          <>
            <h2>Notifications</h2>
            <div className="admin-content-card">
              <p>System notifications will appear here.</p>
            </div>
          </>
        );

      default:
        return <h2>Welcome to Admin Dashboard</h2>;
    }
  };

  return (
    <div className="admin-layout">

      <aside className="admin-sidebar">
        <h2>Smart Leave</h2>
        <p className="admin-sidebar-subtitle">Admin Portal</p>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item}
              className={activeSection === item ? "admin-active-menu" : ""}
              onClick={() => setActiveSection(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <button
          className="admin-logout-button"
          onClick={() => navigate("/")}
        >
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <h1>{activeSection}</h1>
          <span>Welcome, Admin</span>
        </header>

        <section className="admin-content">
          {renderContent()}
        </section>
      </main>

    </div>
  );
}

export default AdminDashboard;
