import React, { useEffect, useState, useMemo} from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function Report() {
    const navigate = useNavigate();

  const location = useLocation();
 const { selectedSemester, selectedClass } = location.state || {
  selectedSemester: "2024 Even Semester",
  selectedClass: "CSE-I 2nd Year Data Structures"
};
  const allStudents = {
    "2024 Odd Semester - CSE-II 2nd Year Data Structures": [
      { name: "Aarav Verma", roll: "00111502723" },
      { name: "Aditi Sharma", roll: "00211502723" },
      { name: "Bhanu Singh", roll: "00311502723" },
      { name: "Chaitanya Das", roll: "00411502723" },
      { name: "Dinesh Rao", roll: "00511502723" },
      { name: "Falak Reddy", roll: "00611502723" },
      { name: "Gaurav Joshi", roll: "00711502723" },
      { name: "Priyal Sinha", roll: "00811502723" }
    ],
    "2024 Even Semester - CSE-II 2nd Year Data Structures": [
      { name: "Aarav Verma", roll: "00111502723" },
      { name: "Aditi Sharma", roll: "00211502723" },
      { name: "Bhanu Singh", roll: "00311502723" },
      { name: "Chaitanya Das", roll: "00411502723" },
      { name: "Dinesh Rao", roll: "00511502723" },
      { name: "Falak Reddy", roll: "00611502723" },
      { name: "Gaurav Joshi", roll: "00711502723" },
      { name: "Priyal Sinha", roll: "00811502723" }
    ],
    "2024 Odd Semester - CSE-II 3rd Year Web Development Technology": [
      { name: "Abhishek Gupta", roll: "00111602723" },
      { name: "Arushi Yadav", roll: "00211602723" },
      { name: "Chander Vasu", roll: "00311602723" },
      { name: "Deepak Pande", roll: "00411602723" },
      { name: "Harish Saini", roll: "00511602723" },
      { name: "Jasman Singh Badal", roll: "00611602723" },
      { name: "Kritika Gaur", roll: "00711602723" },
      { name: "Niharika Aggarwal", roll: "00811602723" }
    ],
    "2024 Odd Semester - CSE-II 3rd Year Advanced Java": [
      { name: "Abhishek Gupta", roll: "00111602723" },
      { name: "Arushi Yadav", roll: "00211602723" },
      { name: "Chander Vasu", roll: "00311602723" },
      { name: "Deepak Pande", roll: "00411602723" },
      { name: "Harish Saini", roll: "00511602723" },
      { name: "Jasman Singh Badal", roll: "00611602723" },
      { name: "Kritika Gaur", roll: "00711602723" },
      { name: "Niharika Aggarwal", roll: "00811602723" }
    ],
    "2024 Odd Semester - IT-I 1st Year Programming in C": [
      { name: "Mithun Das", roll: "00111702723" },
      { name: "Mrinali Vij", roll: "00211702723" },
      { name: "Paras Kumar", roll: "00311702723" },
      { name: "Satya Reddy", roll: "00411702723" },
      { name: "Shikha Wadhawan", roll: "00511702723" },
      { name: "Tanishka Banerjee", roll: "00611702723" },
      { name: "Urvashi Kharbanda", roll: "00711702723" },
      { name: "Viraj Gautham", roll: "00811702723" }
    ],  
    "2024 Even Semester - CSE-I 2nd Year Data Structures":[
      { name: "Arnav Kumar", roll: "00112202723" },
        { name: "Bhanuja Kohli", roll: "00212202723" },
        { name: "Daksh Wadhwa", roll: "00312202723" },
        { name: "Divij Garg", roll: "00412202723" },
        { name: "Nikita Doshi", roll: "00512202723" },
        { name: "Pankaj Singh", roll: "00612202723" },
        { name: "Shivam Kaushik", roll: "00712202723" },
        { name: "Shivangi Bhateja", roll: "00812202723" }

       
    ],
 
    "2025 Odd Semester - CSE-I 3rd Year Advanced Java":
    [
      { name: "Arnav Kumar", roll: "00112202723" },
        { name: "Bhanuja Kohli", roll: "00212202723" },
        { name: "Daksh Wadhwa", roll: "00312202723" },
        { name: "Divij Garg", roll: "00412202723" },
        { name: "Nikita Doshi", roll: "00512202723" },
        { name: "Pankaj Singh", roll: "00612202723" },
        { name: "Shivam Kaushik", roll: "00712202723" },
        { name: "Shivangi Bhateja", roll: "00812202723" }

       
    ],
    "2025 Even Semester - CSE-I 3rd Year Web Development Technology": [
      { name: "Arnav Kumar", roll: "00112202723" },
        { name: "Bhanuja Kohli", roll: "00212202723" },
        { name: "Daksh Wadhwa", roll: "00312202723" },
        { name: "Divij Garg", roll: "00412202723" },
        { name: "Nikita Doshi", roll: "00512202723" },
        { name: "Pankaj Singh", roll: "00612202723" },
        { name: "Shivam Kaushik", roll: "00712202723" },
        { name: "Shivangi Bhateja", roll: "00812202723" }
    ],
"2024 Even Semester - CSE-II 3rd Year AIML": [  
        { name: "Kartik Roy", roll: "00111902723" },
        { name: "Mayank Dabas", roll: "00211902723" },
        { name: "Parul Sharm", roll: "00311902723" },
        { name: "Tushar Tyagi", roll: "00411902723" },
        { name: "Udita Verma", roll: "00511902723" },
        { name: "Vansh Tanwar", roll: "00611902723" },
        { name: "Vedant Manshingha", roll: "00711902723" },
        { name: "Yatharth Madhavan", roll: "00811902723" }
    ],
    "2024 Even Semester - CSE-II 1st Year Programming in C": [
    { name: "Ishita Gambhir", roll: "00112102723" },
    { name: "Jatin Prakash", roll: "00212102723" },
    { name: "Kartikey Gupta", roll: "00312102723" },
    { name: "Prahlad Jain", roll: "00412102723" },
    { name: "Reeba Ansari", roll: "00512102723" },
    { name: "Rachit Tiwari", roll: "00612102723" },
    { name: "Sargun Kaur", roll: "00712102723" },
    { name: "Vikas Behlod", roll: "00812102723" }
  ],

  "2025 Even Semester - CSE-II 2nd Year Theory of Computation": [
    { name: "Ishita Gambhir", roll: "00112102723" },
    { name: "Jatin Prakash", roll: "00212102723" },
    { name: "Kartikey Gupta", roll: "00312102723" },
    { name: "Prahlad Jain", roll: "00412102723" },
    { name: "Reeba Ansari", roll: "00512102723" },
    { name: "Rachit Tiwari", roll: "00612102723" },
    { name: "Sargun Kaur", roll: "00712102723" },
    { name: "Vikas Behlod", roll: "00812102723" }
  ],

  "2025 Odd Semester - CSE-II 2nd Year Theory of Computation": [
    { name: "Ishita Gambhir", roll: "00112102723" },
    { name: "Jatin Prakash", roll: "00212102723" },
    { name: "Kartikey Gupta", roll: "00312102723" },
    { name: "Prahlad Jain", roll: "00412102723" },
    { name: "Reeba Ansari", roll: "00512102723" },
    { name: "Rachit Tiwari", roll: "00612102723" },
    { name: "Sargun Kaur", roll: "00712102723" },
    { name: "Vikas Behlod", roll: "00812102723" }
  ],

  "2025 Odd Semester - CSE-I 2nd Year Data Structures": [
    { name: "Aarav Tyagi", roll: "00112202723" },
    { name: "Aayushi Goyal", roll: "00212202723" },
    { name: "Divyam Mehta", roll: "00312202723" },
    { name: "Ekta Verma", roll: "00412202723" },
    { name: "Mohit Rawat", roll: "00512202723" },
    { name: "Shagun Rana", roll: "00612202723" },
    { name: "Tanmay Dutta", roll: "00712202723" },
    { name: "Vaidehi Sharma", roll: "00812202723" }
  ],

  "2025 Odd Semester - IT-I 1st Year Programming in C": [
    { name: "Anshika Jha", roll: "00112302723" },
    { name: "Aryan Goel", roll: "00212302723" },
    { name: "Harleen Kaur", roll: "00312302723" },
    { name: "Pranjal Bhardwaj", roll: "00412302723" },
    { name: "Rehan Khan", roll: "00512302723" },
    { name: "Ritika Chauhan", roll: "00612302723" },
    { name: "Siddharth Raj", roll: "00712302723" },
    { name: "Vanya Nair", roll: "00812302723" }
  ],

  "2025 Even Semester - CSE-II 1st Year Programming in C": [
    { name: "Aditya Narang", roll: "00112402723" },
    { name: "Ananya Chauhan", roll: "00212402723" },
    { name: "Bhavya Arora", roll: "00312402723" },
    { name: "Darpan Sethi", roll: "00412402723" },
    { name: "Jasmine Pahuja", roll: "00512402723" },
    { name: "Karthik Anand", roll: "00612402723" },
    { name: "Neha Kapoor", roll: "00712402723" },
    { name: "Raghav Awasthi", roll: "00812402723" }
  ]
};

  const key = `${selectedSemester} - ${selectedClass}`;
const students = useMemo(() => allStudents[key] || [], [key]);

  const allValidDates = useMemo(() => {
  const today = new Date();
  const dates = [];
  for (let i = 0; i < 60; i++) {
    const d = new Date();
    d.setDate(today.getDate() - i);
    const day = d.getDay();
    if (day !== 0 && day !== 6) {
      dates.push(d.toISOString().split("T")[0]);
    }
  }
  return dates.reverse();
}, []);


  const entriesPerPage = 15;
  const [datePage, setDatePage] = useState(1);

 const paginatedDates = useMemo(() => {
  return allValidDates.slice(
    (datePage - 1) * entriesPerPage,
    datePage * entriesPerPage
  );
}, [datePage, allValidDates]);


  const [attendanceMatrix, setAttendanceMatrix] = useState([]);

useEffect(() => {
  const matrix = students.map((student) => {
    let presentCount = 0;
    
    // Compute attendance across all dates (for total & percent)
    allValidDates.forEach((date) => {
      const storageKey = `${key}_${date}`;
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed[student.roll] === true) {
          presentCount++;
        }
      }
    });

    // Only fetch paged data for display
    const attendancePerPage = paginatedDates.map((date) => {
  const storageKey = `${key}_${date}`;
  const stored = localStorage.getItem(storageKey);
  if (stored) {
    const parsed = JSON.parse(stored);
    if (student.roll in parsed) {
      return parsed[student.roll]; // true ✅ or false ❌
    }
  }
  return null; // not marked
});

    const percentage = allValidDates.length > 0
      ? ((presentCount / allValidDates.length) * 100).toFixed(1)
      : "0.0";

    return {
      name: student.name,
      roll: student.roll,
      records: attendancePerPage, 
      total: presentCount,
      percent: percentage
    };
  });

  setAttendanceMatrix(matrix);
}, [paginatedDates, students]);

  const totalDatePages = Math.ceil(allValidDates.length / entriesPerPage);

  return (
    <div className="reportpage">
        <div className="report-header">
     
      <h2>{selectedSemester} - {selectedClass}</h2>
<div >
      <div className="date-navigation" >
        <button
          onClick={() => setDatePage((prev) => prev - 1)}
          disabled={datePage === 1}
        >
          ← Previous Dates
        </button>
        <span >
          Page {datePage} of {totalDatePages}
        </span>
        <button
          onClick={() => setDatePage((prev) => prev + 1)}
          disabled={datePage === totalDatePages}
        >
          Next Dates →
        </button>
      </div>
      </div>
</div>
      <div className="attendance-table-wrapper" style={{ overflowX: "auto" }}>
        <table className="report-table">
          <thead>
            <tr>
              <th>Name</th>
              {paginatedDates.map((d) => (
                <th key={d}>{d.slice(5)}</th>
              ))}
              <th>Total</th>
              <th>%</th>
            </tr>
          </thead>
          <tbody>
            {attendanceMatrix.map((student) => (
              <tr key={student.roll}>
                <td>{student.name}</td>
                {student.records.map((status, i) => (
                  <td key={i}>
                    {status === null ? "—" : status ? "✅" : "❌"}
                  </td>
                ))}
                <td>{student.total}</td>
                <td>{student.percent}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="report-back-button"  onClick={() => {
  
  navigate("/dashboard");
}}>Back to Dashboard</button>
    </div>
  );
}

export default Report;
