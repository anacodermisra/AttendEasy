import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AttendancePage() {
    const navigate = useNavigate();

  const location = useLocation();
const { selectedSemester, selectedClass } = location.state || {
  selectedSemester: localStorage.getItem("lastSelectedSemester") || "2025 Odd Semester",
  selectedClass: localStorage.getItem("lastSelectedClass") || "CSE-I 2nd Year Data Structures"
};



  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });

  const [attendance, setAttendance] = useState({});
  const key = `${selectedSemester} - ${selectedClass}`;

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

  

  const students = allStudents[key] || [];
useEffect(() => {
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];
  setDate(localDate);
}, []);
    
useEffect(() => {
  const saved = localStorage.getItem(`${key}_${date}`);
  if (saved) {
    setAttendance(JSON.parse(saved));
  } else {
    setAttendance({}); // no data yet
  }
}, [key, date]);

  const toggleAttendance = (roll) => {
    const updated = {
      ...attendance,
      [roll]: !attendance[roll]
    };
    setAttendance(updated);
    localStorage.setItem(`${key}_${date}`, JSON.stringify(updated));
  };
const saveWithAbsentees = () => {
  // Step 1: Check if anyone is marked present
  const anyPresent = Object.values(attendance).some(val => val === true);

  if (anyPresent) {
    // Step 2: Ensure all students are marked (true or false)
    const updated = {};
    students.forEach((student) => {
      updated[student.roll] = attendance[student.roll] === true; // true or false (default false)
    });
    localStorage.setItem(`${key}_${date}`, JSON.stringify(updated));
    setAttendance(updated); // optional: sync with UI
  } else {
    // If no one is marked, just save whatever is there
    localStorage.setItem(`${key}_${date}`, JSON.stringify(attendance));
  }

  navigate("/dashboard");
};

  return (
    <div className="attendance">
      <h2>{key} - Attendance</h2>

      <div style={{ marginBottom: "1rem" }}>
        <label><strong>Date:</strong> </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <table className="studenttable">
        <thead>
          <tr>
            <th>S No.</th>
            <th>Name</th>
            <th>Roll Number</th>
            <th>Present</th>
          </tr>
        </thead>
        <tbody>
          {students.length > 0 ? (
            students.map((student, index) => (
              <tr key={student.roll}>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.roll}</td>
                <td>
                  <input
                    type="checkbox"
                    checked={attendance[student.roll] || false}
                    onChange={() => toggleAttendance(student.roll)}
                  />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No student data found for this class.</td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="attendance-actions">
    
<button onClick={saveWithAbsentees}>
  Back to Dashboard
</button>


     </div>
    </div>
  );
}

export default AttendancePage;
