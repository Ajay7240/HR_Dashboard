import Candidate from "../models/Candidate.js";
import Employee from "../models/Employee.js";
import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

// @desc    Create candidate
export const createCandidate = async (req, res) => {
    try {
        const { name, email, phone, position } = req.body;

        const candidate = new Candidate({
            name,
            email,
            phone,
            position,
            resume: req.file ? req.file.filename : null,
        });

        await candidate.save();
        res.status(201).json(candidate);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all candidates
export const getCandidates = async (req, res) => {
    try {
        const candidates = await Candidate.find();
        res.json(candidates);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Download candidate resume as PDF
export const downloadResume = async (req, res) => {
    try {
        const candidate = await Candidate.findById(req.params.id);
        if (!candidate) return res.status(404).json({ message: "Candidate not found" });

        const doc = new PDFDocument();
        const filePath = path.join("uploads", `${candidate.name}-resume.pdf`);

        doc.pipe(fs.createWriteStream(filePath));
        doc.fontSize(20).text(`Resume of ${candidate.name}`, { align: "center" });
        doc.moveDown();
        doc.text(`Email: ${candidate.email}`);
        doc.text(`Phone: ${candidate.phone}`);
        doc.text(`Position: ${candidate.position}`);
        doc.end();

        res.download(filePath);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Promote candidate to employee
export const promoteCandidate = async (req, res) => {
    try {
        const candidate = await Candidate.findById(req.params.id);
        if (!candidate) return res.status(404).json({ message: "Candidate not found" });

        const employee = new Employee({
            name: candidate.name,
            email: candidate.email,
            phone: candidate.phone,
            position: candidate.position,
        });

        await employee.save();
        await candidate.deleteOne();

        res.json({ message: "Candidate promoted to employee", employee });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
