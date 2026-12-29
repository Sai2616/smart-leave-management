import { applyLeave } from "../services/leaveService";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getMyProfile } from "../services/authService";
import "./EmployeeDashboard.css";



function EmployeeDashboard() {
  const [activeSection, setActiveSection] = useState("Dashboard");
  const navigate = useNavigate();

const [leaveType, setLeaveType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");



  // Store employee details fetched from backend
  const [user, setUser] = useState(null);

  // Manage loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch employee profile when dashboard loads
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getMyProfile();
        setUser(response.user);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const menuItems = [
    "Dashboard",
    "My Profile",
    "Apply Leave",
    "Leave History",
    "Leave Calendar",
    "Notifications",
  ];


  const handleApplyLeave = async (e) => {
  e.preventDefault();

  const leaveData = {
    leaveType,
    startDate,
    endDate,
    reason
  };

  try {
    // Send leaveData to backend
    const response = await applyLeave(leaveData);

    alert(response.message || "Leave application submitted successfully!");

    // Clear form after successful submission
    setLeaveType("");
    setStartDate("");
    setEndDate("");
    setReason("");

    console.log(response);

  } catch (error) {
    alert(error.message);
  }
};

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const renderContent = () => {
    switch (activeSection) {
      case "Dashboard":
        return (
          <>
            <h2>Dashboard Overview</h2>
            <p>Welcome back! Here is your leave summary.</p>

            <div className="dashboard-cards">
              <div className="dashboard-card">
                <h3>Total Leave Balance</h3>
                <p>24 Days</p>
              </div>

              <div className="dashboard-card">
                <h3>Pending Requests</h3>
                <p>2</p>
              </div>

              <div className="dashboard-card">
                <h3>Approved Leaves</h3>
                <p>5</p>
              </div>
            </div>

            <h3>Recent Activity</h3>
            <p>Your recent leave applications will appear here.</p>
          </>
        );

      case "My Profile":
        return (
          <>
            <h2>My Profile</h2>
            <p>View your employee information here.</p>

            <div className="content-card">
              {loading ? (
                <p>Loading profile...</p>
              ) : error ? (
                <p className="error-message">{error}</p>
              ) : (
                <>
                  <p>
                    <strong>Name:</strong>{" "}
                    {user?.name || "Not available"}
                  </p>

                  <p>
                    <strong>Email:</strong>{" "}
                    {user?.email || "Not available"}
                  </p>

                  <p>
                    <strong>Role:</strong>{" "}
                    {user?.role || "Not available"}
                  </p>

                  <p>
                    <strong>Employee ID:</strong> Not assigned
                  </p>

                  <p>
                    <strong>Department:</strong> Not assigned
                  </p>

                  <p>
                    <strong>Joining Date:</strong> Not assigned
                  </p>
                </>
              )}
            </div>
          </>
        );

      case "Apply Leave":
        return (
          <>
            <h2>Apply for Leave</h2>

            <div className="content-card">
              
<form onSubmit={handleApplyLeave}>
  <label>Leave Type</label>
  <select
    value={leaveType}
    onChange={(e) => setLeaveType(e.target.value)}
    required
  >
    <option value="" disabled>
      Select leave type
    </option>
    <option value="casual">Casual Leave</option>
    <option value="sick">Sick Leave</option>
    <option value="annual">Annual Leave</option>
    <option value="unpaid">Unpaid Leave</option>
  </select>

  <label>Start Date</label>
  <input
    type="date"
    value={startDate}
    onChange={(e) => setStartDate(e.target.value)}
    required
  />

  <label>End Date</label>
  <input
    type="date"
    value={endDate}
    onChange={(e) => setEndDate(e.target.value)}
    required
  />

  <label>Reason</label>
  <textarea
    value={reason}
    onChange={(e) => setReason(e.target.value)}
    placeholder="Enter the reason for your leave"
    rows="4"
    required
  />

  <button type="submit">
    Submit Leave Request
  </button>
</form>

            </div>
          </>
        );

      case "Leave History":
        return (
          <>
            <h2>Leave History</h2>

            <div className="content-card">
              <p>
                Your submitted leave requests and their statuses will appear here.
              </p>
            </div>
          </>
        );

      case "Leave Calendar":
        return (
          <>
            <h2>Leave Calendar</h2>

            <div className="content-card">
              <p>
                Your approved and upcoming leaves will appear here.
              </p>
            </div>
          </>
        );

      case "Notifications":
        return (
          <>
            <h2>Notifications</h2>

            <div className="content-card">
              <p>You have no new notifications.</p>
            </div>
          </>
        );

      default:
        return <h2>Welcome to Employee Dashboard</h2>;
    }
  };

  return (
    <div className="employee-layout">

      <aside className="employee-sidebar">
        <h2>Smart Leave</h2>
        <p className="sidebar-subtitle">Employee Portal</p>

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
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </aside>

      <main className="employee-main">
        <header className="employee-header">
          <h1>{activeSection}</h1>

          <span>
            Welcome, {user?.name || "Employee"}
          </span>
        </header>

        <section className="employee-content">
          {renderContent()}
        </section>
      </main>

    </div>
  );
}

export default EmployeeDashboard;
