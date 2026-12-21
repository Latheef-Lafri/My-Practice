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




