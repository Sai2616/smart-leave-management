
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showInfo, setShowInfo] = useState(false);
  const navigate = useNavigate();

  // Sample leave request data.
  
  const [leaveRequests, setLeaveRequests] = useState([
    {
      id: 1,
      name: "Sai Kumar",
      email: "sai@example.com",
      department: "Engineering",
      employeeId: "EMP001",
      leaveType: "Casual Leave",
      startDate: "2026-12-20",
      endDate: "2026-12-22",
      days: 3,
      reason: "Personal work",
      totalLeaves: 12,
      usedLeaves: 4,
      remainingLeaves: 8,
      status: "Pending",
    },
  ]);

  const menuItems = [
    "Dashboard",
    "Manage Employees",
    "Leave Requests",
    "Leave Records",
    "Leave Policies",
    "Reports & Analytics",
    "Notifications",
  ];

  const openInfo = (request) => {
    setSelectedRequest(request);
    setShowInfo(true);
  };

  const closeInfo = () => {
    setShowInfo(false);
    setSelectedRequest(null);
  };

  const updateRequestStatus = (id, newStatus) => {
    setLeaveRequests((previousRequests) =>
      previousRequests.map((request) =>
        request.id === id
          ? { ...request, status: newStatus }
          : request
      )
    );
  };

  const renderContent = () => {
    switch (activeSection) {
      case "Dashboard":
        return (
          <>
            <h2>Admin Dashboard</h2>
            <p>Overview of leave management activities.</p>

            <div className="admin-stats">
              <div className="admin-card">
                <h3>Total Employees</h3>
                <p>50</p>
              </div>

              <div className="admin-card">
                <h3>Pending Requests</h3>
                <p>
                  {leaveRequests.filter(
                    (request) => request.status === "Pending"
                  ).length}
                </p>
              </div>

              <div className="admin-card">
                <h3>Approved Leaves</h3>
                <p>
                  {leaveRequests.filter(
                    (request) => request.status === "Approved"
                  ).length}
                </p>
              </div>

              <div className="admin-card">
                <h3>Rejected Leaves</h3>
                <p>
                  {leaveRequests.filter(
                    (request) => request.status === "Rejected"
                  ).length}
                </p>
              </div>
            </div>

            <div className="admin-content-card">
              <h3>Recent Leave Requests</h3>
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
                placeholder="Search employees..."
                className="admin-search"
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

            {leaveRequests.length === 0 ? (
              <div className="admin-content-card">
                No leave requests available.
              </div>
            ) : (
              leaveRequests.map((request) => (
                <div className="admin-content-card" key={request.id}>
                  <div className="request-heading">
                    <div>
                      <h3>{request.name}</h3>
                      <p>{request.department}</p>
                    </div>

                    <span
                      className={`request-status ${request.status.toLowerCase()}`}
                    >
                      {request.status}
                    </span>
                  </div>

                  <p>
                    <strong>Leave Type:</strong> {request.leaveType}
                  </p>

                  <p>
                    <strong>Duration:</strong> {request.days} days
                  </p>

                  <div className="request-actions">
                    <button
                      className="approve-button"
                      onClick={() =>
                        updateRequestStatus(request.id, "Approved")
                      }
                      disabled={request.status !== "Pending"}
                    >
                      Approve
                    </button>

                    <button
                      className="reject-button"
                      onClick={() =>
                        updateRequestStatus(request.id, "Rejected")
                      }
                      disabled={request.status !== "Pending"}
                    >
                      Reject
                    </button>

                    <button
                      className="info-button"
                      onClick={() => openInfo(request)}
                    >
                      Info
                    </button>
                  </div>
                </div>
              ))
            )}
          </>
        );

      case "Leave Records":
        return (
          <>
            <h2>Leave Records</h2>
            <p>View employee leave history.</p>

            <div className="admin-content-card">
              <p>Employee leave records will appear here.</p>
            </div>
          </>
        );

      case "Leave Policies":
        return (
          <>
            <h2>Leave Policies</h2>
            <p>Overview of leave policies.</p>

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
            <p>Analyse employee leave information.</p>

            <div className="admin-content-card">
              Reports and analytics will appear here.
            </div>
          </>
        );

      case "Notifications":
        return (
          <>
            <h2>Notifications</h2>
            <p>View system notifications.</p>

            <div className="admin-content-card">
              No new notifications.
            </div>
          </>
        );

      default:
        return <h2>Page not found</h2>;
    }
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div>
          <h2>Smart Leave</h2>
          <p className="sidebar-subtitle">Admin Portal</p>
        </div>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item}
              className={
                activeSection === item ? "active-menu" : ""
              }
              onClick={() => setActiveSection(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <button
          className="admin-logout"
          onClick={() => navigate("/")}
        >
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <h2>{activeSection}</h2>
          <span>Welcome, Admin</span>
        </header>

        <section className="admin-page-content">
          {renderContent()}
        </section>
      </main>

      {showInfo && selectedRequest && (
        <div className="info-modal-overlay" onClick={closeInfo}>
          <div
            className="info-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="info-modal-header">
              <div>
                <h2>Employee Leave Details</h2>
                <p>Review employee information and leave balance.</p>
              </div>

              <button
                className="modal-close"
                onClick={closeInfo}
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>

            <div className="info-section">
              <h3>Employee Information</h3>

              <div className="info-grid">
                <div>
                  <span>Employee Name</span>
                  <strong>{selectedRequest.name}</strong>
                </div>

                <div>
                  <span>Employee ID</span>
                  <strong>{selectedRequest.employeeId}</strong>
                </div>

                <div>
                  <span>Email</span>
                  <strong>{selectedRequest.email}</strong>
                </div>

                <div>
                  <span>Department</span>
                  <strong>{selectedRequest.department}</strong>
                </div>
              </div>
            </div>

            <div className="info-section">
              <h3>Leave Application Details</h3>

              <div className="info-grid">
                <div>
                  <span>Leave Type</span>
                  <strong>{selectedRequest.leaveType}</strong>
                </div>

                <div>
                  <span>Number of Days</span>
                  <strong>{selectedRequest.days} days</strong>
                </div>

                <div>
                  <span>Start Date</span>
                  <strong>{selectedRequest.startDate}</strong>
                </div>

                <div>
                  <span>End Date</span>
                  <strong>{selectedRequest.endDate}</strong>
                </div>

                <div className="full-width">
                  <span>Reason for Leave</span>
                  <strong>{selectedRequest.reason}</strong>
                </div>
              </div>
            </div>

            <div className="info-section">
              <h3>Leave Balance</h3>

              <div className="leave-balance-grid">
                <div className="balance-card">
                  <h2>{selectedRequest.totalLeaves}</h2>
                  <p>Total Leaves</p>
                </div>

                <div className="balance-card">
                  <h2>{selectedRequest.usedLeaves}</h2>
                  <p>Used Leaves</p>
                </div>

                <div className="balance-card remaining">
                  <h2>{selectedRequest.remainingLeaves}</h2>
                  <p>Remaining Leaves</p>
                </div>
              </div>
            </div>

            <div className="info-modal-footer">
              <button className="close-modal-button" onClick={closeInfo}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
