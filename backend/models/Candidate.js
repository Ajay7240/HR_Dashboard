import mongoose from "mongoose";

const candidateSchema = mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        phone: { type: String, required: true },
        position: { type: String, required: true },
        resume: { type: String }, // file path
        status: { type: String, enum: ["Applied", "Interviewed", "Selected"], default: "Applied" },
    },
    { timestamps: true }
);

export default mongoose.model("Candidate", candidateSchema);
