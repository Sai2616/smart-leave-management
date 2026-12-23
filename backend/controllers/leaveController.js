const Leave = require("../models/leave");
const User = require("../models/user");

const applyLeave = async (req, res) => {
  try {
    const { leaveType, startDate, endDate, reason } = req.body;

    if (!leaveType || !startDate || !endDate || !reason) {
      return res.status(400).json({ message: "All leave fields are required" });
    }

    if (new Date(endDate) < new Date(startDate)) {
      return res.status(400).json({ message: "End date cannot be before start date" });
    }

    const leave = await Leave.create({
      employee: req.user.id,
      leaveType,
      startDate,
      endDate,
      reason
    });

    res.status(201).json({
      message: "Leave request submitted",
      leave
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

const getMyLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ employee: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(leaves);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

const getMyLeaveStats = async (req, res) => {
  try {
    const [pending, approved, rejected, total] = await Promise.all([
      Leave.countDocuments({ employee: req.user.id, status: "pending" }),
      Leave.countDocuments({ employee: req.user.id, status: "approved" }),
      Leave.countDocuments({ employee: req.user.id, status: "rejected" }),
      Leave.countDocuments({ employee: req.user.id })
    ]);

    res.status(200).json({ pending, approved, rejected, total });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

const getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate("employee", "name email")
      .sort({ createdAt: -1 });
    res.status(200).json(leaves);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

const approveLeave = async (req, res) => {
  try {
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true, runValidators: true }
    );

    if (!leave) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    res.status(200).json({ message: "Leave request approved", leave });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

const rejectLeave = async (req, res) => {
  try {
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true, runValidators: true }
    );

    if (!leave) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    res.status(200).json({ message: "Leave request rejected", leave });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

const getAdminStats = async (req, res) => {
  try {
    const [totalEmployees, pending, approved, rejected] = await Promise.all([
      User.countDocuments({ role: "employee" }),
      Leave.countDocuments({ status: "pending" }),
      Leave.countDocuments({ status: "approved" }),
      Leave.countDocuments({ status: "rejected" })
    ]);

    res.status(200).json({ totalEmployees, pending, approved, rejected });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  applyLeave,
  getMyLeaves,
  getMyLeaveStats,
  getAllLeaves,
  approveLeave,
  rejectLeave,
  getAdminStats
};