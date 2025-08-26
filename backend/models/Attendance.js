import mongoose from "mongoose";

const attendanceSchema = mongoose.Schema(
    {
        employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
        date: { type: Date, default: Date.now },
        status: { type: String, enum: ["Present", "Absent"], required: true },
    },
    { timestamps: true }
);

export default mongoose.model("Attendance", attendanceSchema);
