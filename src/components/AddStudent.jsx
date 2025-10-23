import { Link } from 'react-router-dom';



function AddStudent(){
    return(
        <>
        <div className="addstudent"> <h2>Add Student</h2>
        <form action="">
            
         <label htmlFor="name">Name:</label>
         <input type="text" id="name" name="name" required />

         <label htmlFor="rollNumber">Roll Number:</label>
         <input type="text" id="rollNumber" name="rollNumber" required />
<div>
   <Link to="/studentlist">
         <button type="submit">Add</button>
         </Link>
         </div>
        </form>
        </div>
        </>
    )
}
export default AddStudent