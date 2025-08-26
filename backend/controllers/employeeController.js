import Employee from "../models/Employee.js";

// @desc    Create employee
export const createEmployee = async (req, res) => {
    try {
        const { name, email, phone, position, role } = req.body;
        const employee = new Employee({ name, email, phone, position, role });
        await employee.save();
        res.status(201).json(employee);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all employees with filters/search
export const getEmployees = async (req, res) => {
    try {
        const { search, role } = req.query;
        let query = {};

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
                { position: { $regex: search, $options: "i" } },
            ];
        }

        if (role) {
            query.role = role;
        }

        const employees = await Employee.find(query);
        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single employee
export const getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) return res.status(404).json({ message: "Employee not found" });
        res.json(employee);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update employee
export const updateEmployee = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) return res.status(404).json({ message: "Employee not found" });

        employee.name = req.body.name || employee.name;
        employee.email = req.body.email || employee.email;
        employee.phone = req.body.phone || employee.phone;
        employee.position = req.body.position || employee.position;
        employee.role = req.body.role || employee.role;

        const updatedEmployee = await employee.save();
        res.json(updatedEmployee);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete employee
export const deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) return res.status(404).json({ message: "Employee not found" });

        await employee.deleteOne();
        res.json({ message: "Employee removed" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
