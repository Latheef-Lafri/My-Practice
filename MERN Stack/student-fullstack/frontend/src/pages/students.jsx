
import { useState,useEffect} from "react";
import apiRequest from "../services/api";

function Students() {

    const [students, setStudents] = useState([]);

    //existing state
    const [name, setName] = useState("");
    const [age, setAge] = useState("");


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
    function addStudent(event) {
        event.preventDefault();

        const parseAge = Number(age);

        if (
            !name.trim() ||
            !Number.isInteger(parseAge) ||
            parseAge < 16 ||
            parseAge > 30
        ) {
            return;
        }

        const newstudent = {
            id: crypto.randomUUID(),
            name: name.trim(),
            age: parseAge
        };

        setStudents(previousStudents => [
            ...previousStudents, newstudent
        ]);

        setName("");
        setAge("");
    }

    // Delete Student Function
    function deleteStudent(id) {
        setStudents(previousStudents =>
            previousStudents.filter(student => student.id !== id)
        );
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
                    type="number"
                    placeholder="Age"
                    value={age}
                    onChange={e => setAge(e.target.value)}
                    min="16"
                    max="30"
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
                    {students.map(student => (
                        <tr key={student.id}>
                            <td>{student.name}</td>
                            <td>{student.age}</td>
                            <td>
                                <button
                                    type="button"
                                    onClick={() => deleteStudent(student.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>




                
            </table>
        </div>
    );
}

export default Students;
