import mongoose from "mongoose";

const employeeSchema = mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        phone: { type: String, required: true },
        position: { type: String, required: true },
        role: { type: String, enum: ["Staff", "Manager"], default: "Staff" },
    },
    { timestamps: true }
);

export default mongoose.model("Employee", employeeSchema);
