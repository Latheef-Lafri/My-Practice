import express from "express";
import pool from "../config/db.js";

const router=express.Router();

// GET All students
router.get("/",async(req,res)=>{
    const result= await pool.query
    ("SELECT * FROM project_students ORDER BY students_id");

    res.status(200).json(result.rows);

});

//Post a student
router.post("/", async (req, res) => {

    const { student_name, age, email, course_id } = req.body;

    const result = await pool.query(
        `INSERT INTO project_students
        (student_name, age, email, course_id)
        VALUES ($1, $2, $3, $4)
        RETURNING *`,
        [student_name, age, email, course_id]
    );

    res.status(201).json({
        message: "Student added successfully",
        student: result.rows[0]
    });

});

export default router;