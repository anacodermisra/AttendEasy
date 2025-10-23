import Login from './components/Login.jsx';
import Footer from'./components/Footer.jsx'
import Dashboard from './components/Dashboard.jsx';
import Navbar from './components/Navbar.jsx';
import StudentList from './components/StudentList.jsx';
import AddStudent from './components/AddStudent.jsx'
import Attendance from './components/Attendance.jsx';
import Report from './components/Report.jsx';
import EditStudent from './components/EditStudent.jsx';

import ProtectedRoute from './components/ProtectedRoute.jsx'; 
import { Routes, Route } from 'react-router-dom';
import  './App.css';
function App(){
  return(
    <>
     
    <Routes>
     
 < Route path='/' element={<Login />}/> 
 <Route path='/dashboard' element= {
 <ProtectedRoute>
  <>
 <Navbar></Navbar>
  <Dashboard/>
 <StudentList/>
  </>
  </ProtectedRoute>
  }/>
  <Route path='/studentlist' element= {
     <ProtectedRoute>
  <>
  <Navbar></Navbar>
  <Dashboard/>
  <StudentList/>
  </>
  </ProtectedRoute>
  }/>
  <Route path='/addstudent' element= {
     <ProtectedRoute>
  <>
 
  <Navbar></Navbar>
  <AddStudent/>
  </>
  </ProtectedRoute>
  }/>
  <Route path='/editstudent' element= {
     <ProtectedRoute>
  <>
 
  <Navbar></Navbar>
  <EditStudent/>
  </>
  </ProtectedRoute>
  }/>
  <Route path='/attendance' element= {
     <ProtectedRoute>
  <>
  <Navbar></Navbar>
  
  <Attendance/>
  </>
  </ProtectedRoute>
  }/>
  
   <Route path='/report' element= {
     <ProtectedRoute>
  <>
  <Navbar></Navbar>
   
  <Report/>
  </>
  </ProtectedRoute>
  }/>
  
    </Routes>
   
    <Footer></Footer>
    </>
  )
}
export default App