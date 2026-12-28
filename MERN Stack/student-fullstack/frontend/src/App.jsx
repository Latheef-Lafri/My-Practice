//Student Details Form

/*import { useState } from "react";

function App() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const [course, setCourse] = useState("");

    function handleSubmit(event) {

        event.preventDefault();

        alert(
            `Name: ${name}\nEmail: ${email}\nAge: ${age}\nCourse: ${course}`
        );

    }

    return (
        <form onSubmit={handleSubmit}>

            <h2>Student Registration</h2>

            <label>Name:</label>
            <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                required
            />

            <br /><br />

            <label>Email:</label>
            <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
            />

            <br /><br />

            <label>Age:</label>
            <input
                type="number"
                value={age}
                onChange={e => setAge(e.target.value)}
                required
            />

            <br /><br />

            <label>Course:</label>
            <select
                value={course}
                onChange={e => setCourse(e.target.value)}
                required
            >
                <option value="">Select Course</option>
                <option value="SE">SE</option>
                <option value="IT">IT</option>
                <option value="CS">CS</option>
            </select>

            <br /><br />

            <button type="submit">
                Register Student
            </button>

        </form>
    );

}

export default App;

*/






/*import studentCard from "./components/studentCard.jsx";
function App (){
  return(
    <>
    <studentCard
     name="Raja"
     age={22}
     course="SE"
     />
    
    <studentCard
    name="Kumar"
    age={23}
    course="IT"
    />
    </>
  );
}

export default App;



function App() {

    const students = [
        { id: 1, name: "Raja" },
        { id: 2, name: "Kumaran" },
        { id: 3, name: "Ahamed" }
    ];

    return (
        <>
            <h1>Student List</h1>

            {students.map(student => (
                <p key={student.id}>
                    {student.name}
                </p>
            ))}
        </>
    );

}

export default App;

*/






/*import { useState } from "react";

function App(){
  const[count,setcount]=useState(0);

  return(
    <>
    <h1>Count:{count}</h1>

    <button onClick={()=> setcount(c=>c+1)}> Incerease </button>

    <button onClick={()=> setcount(c=>c-1)}>Decrease</button>

    <button onClick={()=> setcount(0)}>Reset</button>
    </>
  );
}

export default App;
*/








/*function App(){
  function handleclick(){
    alert("Button Cliked!");
  }

  return(
    <button onClick={handleclick}> Click Me</button>
  );
}
export default App;
*/






/*function App(){
  function handleWelcome(){
    alert("Welcome Students!");
  }

  function handleThankyou(){
    alert("Thank you!");
  }

  return(
    <>
    <button onClick={handleWelcome}>Welcome</button>
    <button onClick={handleThankyou}>Thank You</button>
    </>
  );
}

export default App;
*/



/*import { useState, useEffect } from "react";

function App() {

    const [count, setCount] = useState(0);

    useEffect(() => {

        document.title = `Count: ${count}`;

    }, [count]);

    return (
        <>
            <h1>Count: {count}</h1>

            <button onClick={() => setCount(c => c + 1)}>
                Increase
            </button>
        </>
    );

}

export default App;

*/

/*import { useState } from "react";

function App (){
    const[isLoggedIn,setIsLoggedIn]=useState(false);

    return(
        <>
        {
            isLoggedIn?  (
                <h1> Welcome to Dashboard </h1>
            ) :
            (<h1>Please Login</h1>)
        }

        <button onClick={()=> setIsLoggedIn (v=>!v)}> { isLoggedIn? "Logout" : "Login"}  </button>
        </>
    );
}
export default App;
*/






// list rendering

/*function App(){
    const students=[
        {id:1,name:"Raja"},
        {id:2,name:"Raj"},
        {id:3,name:"Kumar"},
        {id:4,name:"Ahmed"}
    ];

    return(
        <>
        <h1>Student List</h1>
        {students.map(students => (<p key={students.id}>{students.name}</p>))}
        </>
    );
}
export default App;

*/

//Controlled component

/*import { useState } from "react";

function App(){
    const [name,setName]=useState("");

    function handlesubmit(event){
       event.preventDefault () ;
       alert(`student name:${name}`);
    }

    return(
        <form onSubmit={handlesubmit}>
            <label>Student Name</label>
            <input type="text"
            value={name}
            onChange={event=>setName ( event.target.value)}
            required/>

            <button type="Submit">
                Submit
            </button>
        </form>

    );
}
export default App;
*/


//final project
/*
import { Routes,Route,Link,useNavigate } from "react-router";
import Students from "./pages/students.jsx";
import Login from "./pages/Login.jsx";


const API_URL=import.meta.env.VITE_API_URL;


function Home(){
    return <h1>Home Page</h1>;

}

function Student(){
    return<h1>Student Page</h1>;
    
}


//  function About(){
//      return<h1>About Page</h1>;
// }

//Logout Function
function Logout(){
    const navigate=useNavigate();

    function handleLogout(){
        localStorage.removeItem("token");
        alert("Logout Successful");
        navigate("/login");
    }

    return(
        <button onClick={handleLogout}>Logout</button>
    );
}


function App(){
    return(
      <>
      <nav>
        <Link to ="/">Home</Link>
        {"|"}
        <Link to ="/students">Students</Link>
        {"|"}
        <Link to ="/About">About</Link>
        {"|"}
        <Link to ="/login">Login</Link>
       
        <Logout/>
        
        
      </nav>
       
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Students" element={<Student/>}/>
        <Route path="/about" element={<about/>}/>
        <Route path="/login" element={<Login/>}/>
      </Routes>
      </>

    );
}

export default App;
*/




//mini project
/*   import Students from "./pages/students.jsx";


  function App(){
      return(
          <Students />
       );
   }
   export default App;
  */ 