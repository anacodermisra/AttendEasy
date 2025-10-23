import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const classOptions = {
  
  "2024 Odd Semester": ["CSE-II 2nd Year Data Structures", "CSE-II 3rd Year Web Development Technology", "CSE-II 3rd Year Advanced Java", "IT-I 1st Year Programming in C"],
  "2024 Even Semester": ["CSE-I 2nd Year Data Structures", "CSE-II 2nd Year Data Structures", "CSE-II 3rd Year AIML", "CSE-II 1st Year Programming in C"],
  "2025 Odd Semester": ["CSE-I 2nd Year Data Structures", "CSE-I 3rd Year Advanced Java", "IT-I 1st Year Programming in C"],
  "2025 Even Semester": ["CSE-II 2nd Year Theory of Computation", "CSE-I 3rd Year Web Development Technology", "CSE-II 1st Year Programming in C"]
};

function Dashboard() {
  const navigate = useNavigate();

  const [selectedSemester, setSelectedSemester] = useState("2025 Even Semester");
  const [selectedClass, setSelectedClass] = useState(classOptions["2025 Even Semester"][0]);

  // Navigate automatically when semester or class changes
  useEffect(() => {
    if (selectedSemester && selectedClass) {
      navigate('/studentlist', {
        state: {
          selectedSemester,
          selectedClass
        }
      });
    }
  }, [selectedSemester, selectedClass, navigate]);

  const handleSemesterChange = (e) => {
    const newSemester = e.target.value;
    setSelectedSemester(newSemester);
    setSelectedClass(classOptions[newSemester][0]); // reset class to first
  };

  const handleClassChange = (e) => {
    setSelectedClass(e.target.value);
  };

  return (
    <div className="studentlists">
      <div className="dashboard">
        <div className="dropdowns">

          <div className="dropdown">
            <select value={selectedSemester} onChange={handleSemesterChange}>
              {Object.keys(classOptions).map((semester) => (
                <option key={semester} value={semester}>{semester}</option>
              ))}
            </select>
          </div>

          <div className="dropdown">
            <select value={selectedClass} onChange={handleClassChange}>
              {classOptions[selectedSemester].map((cls) => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;
