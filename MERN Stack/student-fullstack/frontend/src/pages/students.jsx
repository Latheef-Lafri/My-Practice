
import { useState,useEffect} from "react";
import apiRequest from "../services/api";

function Students() {

    const [students, setStudents] = useState([]);

    //existing state
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [email,setEmail]=useState("");
    const [courseId,setCourseId]=useState("");


    async function getStudents(){
        try{
            const data=await apiRequest("/students");
            const formattedStudent=data.map(student=>({
                id:student.student_id,
                name:student.student_name,
                age:student.age
            }));

            setStudents(formattedStudent);
            console.log(formattedStudent);
        }
        catch(error){
            console.log(error.message);
        }
    }

    useEffect(()=>{getStudents();},
[]);



 

    // Add Student Function
  async function addStudent(event){
    event.preventDefault();

    const parseAge=Number(age);
    const parseCourseId=Number(courseId);

    if(
        !name.trim() ||
        !email.trim() ||
        !Number.isInteger(parseAge) ||
        parseAge < 16   ||
        parseAge > 30   ||
        !Number.isFinite(parseCourseId) ||
        parseCourseId<=0
    ){
        alert("Please enter valid student details");
        return;
    }

    try{
        await apiRequest("/students", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                student_name: name.trim(),
                age: parseAge,
                email: email.trim(),
                course_id: parseCourseId
            })
        });

        await getStudents();
        setName("");
        setAge("");
        setEmail("");
        setCourseId("");
    }
    catch(error){
        console.log(error.message);
    }
  }

    // Delete Student Function
  async function deleteStudent(id){
    const conformDelete = window.confirm(
        "Are tou sure tou went to delete this studnts?"
    );
    if(!conformDelete){
        return;
    }
    try{
        const data =await apiRequest(`/students/${id}`,
            {method:"DELETE"}
        );

        alert(data.message  || "Student Delete successfully");

        await getStudents();

    }
    catch(error){
        alert(error.message);
    }
  }

    return (
        <div>
            <h1>Student Management System</h1>
           


            <button onClick={getStudents}>Get Students</button>

            <br></br>
            <br></br>

            <form onSubmit={addStudent}>
                <input
                    placeholder="Student Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Age"
                    value={age}
                    onChange={e => setAge(e.target.value)}
                    min="16"
                    max="30"
                    required
                />

                <input
                    type="number"
                    placeholder="Course ID"
                    value={courseId}
                    onChange={e => setCourseId(e.target.value)}
                    min="1"
                    required
                />

                <button type="submit">Add Student</button>
            </form>

            <h2>Student List</h2>

            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Action</th>
                    </tr>
                </thead>


<tbody>
    {students.length === 0 ? (
        <tr>
            <td colSpan="3">No Students Found</td>
        </tr>
    ) : (
        students.map(student => (
            <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>
                    <button type="button"
                    onClick={() =>
                        deleteStudent(student.id)
                    }>Delete</button>
                </td>
            </tr>
        ))
    )}
</tbody>


                
            </table>
        </div>
    );
}

export default Students;
