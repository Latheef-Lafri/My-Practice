import express from "express";
import pool from "../config/db.js";
import validatestudent from "../middleware/validatestudent.js";

const router=express.Router();

// GET All Students
router.get("/", async (req, res) => {

    const { search = "" } = req.query;

    try {
        const result = await pool.query(
            `SELECT * FROM project_students
             WHERE student_name ILIKE $1
             ORDER BY student_id`,
            [`%${search}%`]
        );

        res.status(200).json(result.rows);

    } catch (error) {

        console.log(error.message);

        res.status(500).json({
            message: "Database error"
        });

    }

});

// GET One Student
router.get("/:id", async (req, res) => {

    const { id } = req.params;

    const result = await pool.query(
        "SELECT * FROM project_students WHERE student_id = $1",
        [id]
    );

    if (result.rowCount === 0) {
        return res.status(404).json({
            message: "student not found"
        });
    }

    res.status(200).json(result.rows[0]);

});



//Post a student
router.post("/",validatestudent, async (req, res) => {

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

// Update a student
router.put("/:id",validatestudent, async(req,res)=>{
    const{id}=req.params;
    const{student_name,age,email,course_id}=req.body;

    const result= await pool.query(
        `UPDATE project_students
        SET student_name=$1,
        age=$2,
        email=$3,
        course_id=$4
        WHERE student_id=$5
        RETURNING *`,
        [student_name,age,email,course_id,id]

    );

    if(result.rowCount===0){
        return res.status(404).json({message:"student not found"});
    }

    res.status(200).json({message:"student updated successfully",student:result.rows[0]});
});

// delete a student
router.delete("/:id",async(req,res)=>{
    const{id}=req.params;

    const result=await pool.query
    (`DELETE FROM project_students
        WHERE student_id=$1`,[id])


if(result.rowCount===0){
    return res.status(404).json({message:"student not found"});
}

res.status(200).json({message:"student deleted successfullay"});
});

export default router;