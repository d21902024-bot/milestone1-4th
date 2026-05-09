const express = require("express");
const router = express.Router();

const Assignment = require("../models/assignment");
const Submission = require("../models/submission");


// CREATE ASSIGNMENT
router.post("/", async (req, res) => {

    try {

        const { title, subject, description, dueDate } = req.body;

        if (!title || !subject || !dueDate) {
            return res.status(400).json({
                message: "Required fields missing"
            });
        }

        const assignment = new Assignment({
            title,
            subject,
            description,
            dueDate
        });

        await assignment.save();

        res.status(201).json(assignment);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// GET ALL ASSIGNMENTS
router.get("/", async (req, res) => {

    try {

        const assignments = await Assignment.find();

        assignments.forEach(async (a) => {
            if (new Date(a.dueDate) < new Date()) {
                a.status = "closed";
                await a.save();
            }
        });

        res.json(assignments);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// GET SINGLE ASSIGNMENT
router.get("/:id", async (req, res) => {

    try {

        const assignment = await Assignment.findById(req.params.id);

        if (!assignment) {
            return res.status(404).json({
                message: "Assignment not found"
            });
        }

        res.json(assignment);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// UPDATE ASSIGNMENT
router.put("/:id", async (req, res) => {

    try {

        const updatedAssignment = await Assignment.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedAssignment);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// DELETE ASSIGNMENT
router.delete("/:id", async (req, res) => {

    try {

        await Assignment.findByIdAndDelete(req.params.id);

        res.json({
            message: "Assignment deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// GET SUBMISSIONS OF PARTICULAR ASSIGNMENT
router.get("/:id/submissions", async (req, res) => {

    try {

        const submissions = await Submission.find({
            assignmentId: req.params.id
        });

        res.json(submissions);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;