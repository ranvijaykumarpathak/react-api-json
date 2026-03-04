import { useState,useEffect } from "react";

function  App(){

    const [students,setStudents]=useState([]);

    useEffect(()=>{
      fetch("http://localhost:5000/students")
      .then(res=>res.json())
      .then(data=>setStudents(data));
    },[]);

    return (
      <>
        <h2>Student List </h2>
        {
          students.map(s=>(
            <p  key={s.id}>{s.name} - {s.course}</p>
          ))
        }
      </>
    )
}
export default App;