import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";

// @desc    Mark attendance
export const markAttendance = async (req, res) => {
    try {
        const { employeeId, status } = req.body;

        const employee = await Employee.findById(employeeId);
        if (!employee) return res.status(404).json({ message: "Employee not found" });

        // Prevent duplicate attendance for same day
        const today = new Date().setHours(0, 0, 0, 0);
        const existing = await Attendance.findOne({
            employee: employeeId,
            date: { $gte: today },
        });

        if (existing) {
            existing.status = status;
            await existing.save();
            return res.json({ message: "Attendance updated", existing });
        }

        const attendance = new Attendance({ employee: employeeId, status });
        await attendance.save();

        res.status(201).json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get attendance list with filters
export const getAttendance = async (req, res) => {
    try {
        const { search, status, date } = req.query;
        let query = {};

        if (status) query.status = status;
        if (date) {
            const start = new Date(date);
            const end = new Date(date);
            end.setHours(23, 59, 59, 999);
            query.date = { $gte: start, $lte: end };
        }

        let attendance = await Attendance.find(query).populate("employee");

        if (search) {
            attendance = attendance.filter((a) =>
                a.employee.name.toLowerCase().includes(search.toLowerCase())
            );
        }

        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
