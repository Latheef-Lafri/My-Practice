import express from "express";
import pool from "./config/db.js";
import studentRoutes from "./routes/studentRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();
app.use(express.json());
app.use(errorHandler);

app.use("/api/students", studentRoutes);
app.use("/api/courses",courseRoutes);

app.get("/",(req,res)=>{
    res.send("students Mnagement API");
});

app.post("/api/students", (req, res) => {
    res.send("Student Added");
});

//students table
app.get("/api/students",async(req,res)=>{
    
    try{
        const result= await pool.query
        ("SELECT * FROM project_students");

        res.status(200).json(result.rows);
    }


    catch (error){
        console.log(error.message);

        res.status(500).json({message:"Database error"});
    }
});

// courses table
app.get("/api/courses",async(req,res)=>{
    
    try{
        const result= await pool.query
        ("SELECT * FROM project_courses");

        res.status(200).json(result.rows);
    }


    catch (error){
        console.log(error.message);

        res.status(500).json({message:"Database error"});
    }
});

app.use((req,res)=>{
    res.status(404).json({
        message:"API endpoint not found"
    });
});



const PORT=process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);

});