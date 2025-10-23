import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";



function EditStudent(){
    const location = useLocation();
  const navigate = useNavigate();

  const { name = "", roll = "" } = location.state || {};

  const [studentName, setStudentName] = useState(name);
  const [studentRoll, setStudentRoll] = useState(roll)
  const handleSubmit = (e) => {
    e.preventDefault();

    // Optional: Save updated student info to localStorage here if needed
    alert(`Updated student: ${studentName} (${studentRoll})`);

    // Navigate back to student list
    navigate(-1); // or navigate("/studentlist");
  };
    return(
        <>
        <div className="addstudent"> <h2>Edit </h2>
        <form onSubmit={handleSubmit}>
         
         <label htmlFor="name">Name:</label>
         <input type="text" id="name" name="name" required value={studentName}  onChange={(e) => setStudentName(e.target.value)}/>

         <label htmlFor="rollNumber">Roll Number:</label>
         <input type="text" id="rollNumber" name="rollNumber" required value={studentRoll} onChange={(e) => setStudentRoll(e.target.value)}/>
<div>
   
         <button type="submit">Update </button>
       
         </div>
        </form>
        </div>
        </>
    )
}
export default EditStudent