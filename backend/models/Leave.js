import mongoose from "mongoose";

const leaveSchema = mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    reason: { type: String, required: true },
    status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
    document: { type: String }, // optional file upload
  },
  { timestamps: true }
);

export default mongoose.model("Leave", leaveSchema);
