import pool from "./config/db.js";

try{
    const result=await pool.query("SELECT * FROM project_students");

    console.log("Database Connected Successfully");
    console.table(result.rows);
}

catch(error){
    console.log(error.message);
}
 
finally{
    await pool.end();
}