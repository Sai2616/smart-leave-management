const express = require("express");

const router = express.Router();

// Middleware
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

// Controller functions
const {
  applyLeave,
  getMyLeaves,
  getMyLeaveStats,
  getAllLeaves,
  approveLeave,
  rejectLeave,
  getAdminStats
} = require("../controllers/leaveController");


// ============================================
// EMPLOYEE LEAVE ROUTES
// ============================================

// Apply for leave
// POST /api/leaves
router.post("/apply", protect, applyLeave);

// Get the logged-in user's leave requests
// GET /api/leaves/my
router.get("/my", protect, getMyLeaves);

// Get the logged-in user's leave request counts
// GET /api/leaves/stats
router.get("/stats", protect, getMyLeaveStats);


// ============================================
// ADMIN LEAVE ROUTES
// ============================================

// Get all leave requests
// GET /api/leaves/all
router.get("/all", protect, adminOnly, getAllLeaves);

// Get overall admin dashboard statistics
// GET /api/leaves/admin/stats
router.get("/admin/stats", protect, adminOnly, getAdminStats);

// Approve a leave request
// PUT /api/leaves/approve/:id
router.put("/approve/:id", protect, adminOnly, approveLeave);

// Reject a leave request
// PUT /api/leaves/reject/:id
router.put("/reject/:id", protect, adminOnly, rejectLeave);


module.exports = router;