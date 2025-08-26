import Leave from "../models/Leave.js";
import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";
import path from "path";

// @desc    Create leave request (only for Present employees)
export const createLeave = async (req, res) => {
    try {
        const { employeeId, startDate, endDate, reason } = req.body;

        // Check employee exists
        const employee = await Employee.findById(employeeId);
        if (!employee) return res.status(404).json({ message: "Employee not found" });

        // Ensure employee has "Present" status today
        const today = new Date().setHours(0, 0, 0, 0);
        const attendance = await Attendance.findOne({
            employee: employeeId,
            date: { $gte: today },
        });

        if (!attendance || attendance.status !== "Present") {
            return res.status(400).json({ message: "Only present employees can apply for leave" });
        }

        const leave = new Leave({
            employee: employeeId,
            startDate,
            endDate,
            reason,
            document: req.file ? req.file.filename : null,
        });

        await leave.save();
        res.status(201).json(leave);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all leaves with filters
export const getLeaves = async (req, res) => {
    try {
        const { status, search } = req.query;
        let query = {};

        if (status) query.status = status;

        let leaves = await Leave.find(query).populate("employee");

        if (search) {
            leaves = leaves.filter((l) =>
                l.employee.name.toLowerCase().includes(search.toLowerCase())
            );
        }

        res.json(leaves);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update leave status (HR action)
export const updateLeaveStatus = async (req, res) => {
    try {
        const leave = await Leave.findById(req.params.id);
        if (!leave) return res.status(404).json({ message: "Leave not found" });

        leave.status = req.body.status || leave.status;
        await leave.save();

        res.json({ message: "Leave status updated", leave });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Download leave document
export const downloadDocument = async (req, res) => {
    try {
        const leave = await Leave.findById(req.params.id);
        if (!leave || !leave.document) {
            return res.status(404).json({ message: "Document not found" });
        }

        const filePath = path.join("uploads", leave.document);
        res.download(filePath);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Approved Leaves for Calendar
export const getApprovedLeaves = async (req, res) => {
    try {
        const leaves = await Leave.find({ status: "Approved" }).populate("employee");
        res.json(leaves);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
