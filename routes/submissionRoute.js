const express = require("express");
const router = express.Router();

const Submission = require("../models/submission");
const Assignment = require("../models/assignment");


// SUBMIT ASSIGNMENT
router.post("/", async (req, res) => {

    try {

        const { assignmentId, studentName, content } = req.body;

        const assignment = await Assignment.findById(assignmentId);

        if (!assignment) {
            return res.status(404).json({
                message: "Assignment not found"
            });
        }

        if (new Date() > new Date(assignment.dueDate)) {

            assignment.status = "closed";
            await assignment.save();

            return res.status(400).json({
                message: "Deadline passed. Submission rejected"
            });
        }

        const submission = new Submission({
            assignmentId,
            studentName,
            content
        });

        await submission.save();

        res.status(201).json(submission);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;