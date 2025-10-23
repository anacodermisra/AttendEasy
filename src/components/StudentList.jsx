import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
  import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from 'react';

function StudentList() {
  const location = useLocation();
 

  const { selectedSemester, selectedClass } = location.state || {
    selectedSemester: "2025 Even Semester",
    selectedClass: "CSE-I 2nd Year Data Structures"
  };


const navigate = useNavigate();


useEffect(() => {
  if (selectedSemester && selectedClass) {
    localStorage.setItem("lastSelectedSemester", selectedSemester);
    localStorage.setItem("lastSelectedClass", selectedClass);
  }
}, [selectedSemester, selectedClass]);


  let studentRows;

  
  const key = `${selectedSemester} - ${selectedClass}`;

   switch (key) {
    case "2024 Odd Semester - CSE-II 2nd Year Data Structures":
    case "2024 Even Semester - CSE-II 2nd Year Data Structures": //done
      studentRows = (
        <>
          <tr><td>1.</td><td>Aarav Verma</td><td>00111502723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Aarav Verma",  roll: "00111502723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>2.</td><td>Aditi Sharma</td><td>00211502723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Aditi Sharma",  roll: "00211502723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>3.</td><td>Bhanu Singh</td><td>00311502723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Bhanu Singh",  roll: "00311502723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>4.</td><td>Chaitanya Das</td><td>00411502723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Chaitanya Das",  roll: "00411502723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>5.</td><td>Dinesh Rao</td><td>00511502723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Dinesh Rao",  roll: "00511502723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>6.</td><td>Falak Reddy</td><td>00611502723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Falak Reddy",  roll: "00611502723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>7.</td><td>Gaurav Joshi</td><td>00711502723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Gaurav Joshi",  roll: "00711502723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>8.</td><td>Priyal Sinha</td><td>00811502723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Priyal Sinha",  roll: "00811502723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        </>
      );
      break;

    case "2024 Odd Semester - CSE-II 3rd Year Web Development Technology":
    case "2024 Odd Semester - CSE-II 3rd Year Advanced Java"://done
      studentRows = (
        <>
          <tr><td>1.</td><td>Abhishek Gupta</td><td>00111602723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Abhishek Gupta",  roll: "00111602723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>2.</td><td>Arushi Yadav</td><td>00211602723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Arushi Yadav",  roll: "00211602723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>3.</td><td>Chander Vasu</td><td>00311602723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Chander Vasu",  roll: "00311602723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>4.</td><td>Deepak Pande</td><td>00411602723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Deepak Pande",  roll: "00411602723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>5.</td><td>Harish Saini</td><td>00511602723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Harish Saini",  roll: "00511602723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>6.</td><td>Jasman Singh Badal</td><td>00611602723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Jasman Singh Badal",  roll: "00611602723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>7.</td><td>Kritika Gaur</td><td>00711602723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Kritika Gaur",  roll: "00711602723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>8.</td><td>Niharika Aggarwal</td><td>00811602723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Niharika Aggarwal",  roll: "00811602723"  }})} ></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        </>
      );
      break;

    case "2024 Odd Semester - IT-I 1st Year Programming in C"://done
      studentRows = (
        <>
          <tr><td>1.</td><td>Mithun Das</td><td>00111702723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Mithun Das",  roll: "00111702723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>2.</td><td>Mrinali Vij</td><td>00211702723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Mrinali Vij",  roll: "00211702723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>3.</td><td>Paras Kumar</td><td>00311702723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Paras Kumar",  roll: "00311702723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>4.</td><td>Satya Reddy</td><td>00411702723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Satya Reddy",  roll: "00411702723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>5.</td><td>Shikha Wadhawan</td><td>00511702723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Shikha Wadhawan",  roll: "00511702723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>6.</td><td>Tanishka Banerjee</td><td>00611702723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Tanishka Banerjee",  roll: "00611702723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>7.</td><td>Urvashi Kharbanda</td><td>00711702723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Urvashi Kharbanda",  roll: "00711702723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
          <tr><td>8.</td><td>Viraj Gautham</td><td>00811702723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Viraj Gautham",  roll: "00811702723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        </>
      );
      break;

    case "2024 Even Semester - CSE-I 2nd Year Data Structures":
      case "2025 Odd Semester - CSE-I 3rd Year Advanced Java":
        case "2025 Even Semester - CSE-I 3rd Year Web Development Technology": //done
    studentRows = (
      <>
        <tr><td>1.</td><td>Arnav Kumar</td><td>00111802723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Arnav Kumar",  roll: "00111802723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        <tr><td>2.</td><td>Bhanuja Kohli</td><td>00211802723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Bhanuja Kohli",  roll: "00211802723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        <tr><td>3.</td><td>Daksh Wadhwa</td><td>00311802723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Daksh Wadhwa",  roll: "00311802723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        <tr><td>4.</td><td>Divij Garg</td><td>00411802723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Divij Garg",  roll: "00411802723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        <tr><td>5.</td><td>Nikita Doshi</td><td>00511802723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Nikita Doshi",  roll: "00511802723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        <tr><td>6.</td><td>Pankaj Singh</td><td>00611802723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Pankaj Singh",  roll: "00611802723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        <tr><td>7.</td><td>Shivam Kaushik</td><td>00711802723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Shivam Kaushik",  roll: "00711802723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        <tr><td>8.</td><td>Shivangi Bhateja</td><td>00811802723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Shivangi Bhateja",  roll: "00811802723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
      </>
    );
    break;
      case "2024 Even Semester - CSE-II 3rd Year AIML":
      
    studentRows = (
      <>
        <tr><td>1.</td><td>Kartik Roy</td><td>00111902723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Kartik Roy",  roll: "00111902723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        <tr><td>2.</td><td>Mayank Dabas</td><td>00211902723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Mayank Dabas",  roll: "00211902723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        <tr><td>3.</td><td>Parul Sharma</td><td>00311902723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Parul Sharma",  roll: "00311902723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        <tr><td>4.</td><td>Tushar Tyagi</td><td>00411902723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Tushar Tyagi",  roll: "00411902723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        <tr><td>5.</td><td>Udita Verma</td><td>00511902723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Udita Verma",  roll: "00511902723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        <tr><td>6.</td><td>Vansh Tanwar</td><td>00611902723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Vansh Tanwar",  roll: "00611902723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        <tr><td>7.</td><td>Vedant Manshingha</td><td>00711902723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Vedant Manshingha",  roll: "00711902723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
        <tr><td>8.</td><td>Yatharth Madhavan</td><td>00811902723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Yatharth Madhavan",  roll: "00811902723"  }})}></i><i className="fas fa-trash action-icon delete-icon" title="Delete"></i></td></tr>
      </>
    );
    break;
          case "2024 Even Semester - CSE-II 3rd Year AIML":
      
    studentRows = (
      <>
        <tr><td>1.</td><td>Kartik Roy</td><td>00112002723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Kartik Roy",  roll: "00112002723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>2.</td><td>Mayank Dabas</td><td>00212002723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Mayank Dabas",  roll: "00212002723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>3.</td><td>Parul Sharma</td><td>00312002723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Parul Sharma",  roll: "00312002723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>4.</td><td>Tushar Tyagi</td><td>00412002723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Tushar Tyagi",  roll: "00412002723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>5.</td><td>Udita Verma</td><td>00512002723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Udita Verma",  roll: "00512002723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>6.</td><td>Vansh Tanwar</td><td>00612002723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Vansh Tanwar",  roll: "00612002723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>7.</td><td>Vedant Manshingha</td><td>00712002723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Vedant Manshingha",  roll: "00712002723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>8.</td><td>Yatharth Madhavan</td><td>00812002723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit" onClick={() => navigate("/editstudent", { state: { name: "Yatharth Madhavan",  roll: "00812002723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      </>
    );
    break;
          case "2024 Even Semester - CSE-II 1st Year Programming in C":
            case "2025 Even Semester - CSE-II 2nd Year Theory of Computation":
      
    studentRows = (
      <>
        <tr><td>1.</td><td>Ishita Gambhir</td><td>00112102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Ishita Gambhir",  roll: "00112102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>2.</td><td>Jatin Prakash</td><td>00212102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Jatin Prakash",  roll: "00212102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>3.</td><td>Kartikey Gupta</td><td>00312102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Kartikey Gupta",  roll: "00312102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>4.</td><td>Prahlad Jain</td><td>00412102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Prahlad Jain",  roll: "00412102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>5.</td><td>Reeba Ansari</td><td>00512102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Reeba Ansari",  roll: "00512102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>6.</td><td>Rachit Tiwari</td><td>00612102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Rachit Tiwari",  roll: "00612102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>7.</td><td>Sargun Kaur</td><td>00712102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Sargun Kaur",  roll: "00712102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>8.</td><td>Vikas Behlod</td><td>00812102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Vikas Behlod",  roll: "00812102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      </>
    );
    break;
           case "2025 Odd Semester - CSE-II 2nd Year Theory of Computation":
      
    studentRows = (
      <>
        <tr><td>1.</td><td>Ishita Gambhir</td><td>00112102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Ishita Gambhir",  roll: "00112102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>2.</td><td>Jatin Prakash</td><td>00212102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Jatin Prakash",  roll: "00212102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>3.</td><td>Kartikey Gupta</td><td>00312102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Kartikey Gupta",  roll: "00312102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>4.</td><td>Prahlad Jain</td><td>00412102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Prahlad Jain",  roll: "00412102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>5.</td><td>Reeba Ansari</td><td>00512102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Reeba Ansari",  roll: "00512102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>6.</td><td>Rachit Tiwari</td><td>00612102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Rachit Tiwari",  roll: "00612102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>7.</td><td>Sargun Kaur</td><td>00712102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Sargun Kaur",  roll: "00712102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
        <tr><td>8.</td><td>Vikas Behlod</td><td>00812102723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Vikas Behlod",  roll: "00812102723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      </>
    );
    break;
    case "2025 Odd Semester - CSE-I 2nd Year Data Structures":
  studentRows = (
    <>
      <tr><td>1.</td><td>Aarav Tyagi</td><td>00112202723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Aarav Tyagi",  roll: "00112202723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>2.</td><td>Aayushi Goyal</td><td>00212202723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Aayushi Goyal",  roll: "00212202723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>3.</td><td>Divyam Mehta</td><td>00312202723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Divyam Mehta",  roll: "00312202723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>4.</td><td>Ekta Verma</td><td>00412202723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Ekta Verma",  roll: "00412202723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>5.</td><td>Mohit Rawat</td><td>00512202723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Mohit Rawat",  roll: "00512202723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>6.</td><td>Shagun Rana</td><td>00612202723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Shagun Rana",  roll: "00612202723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>7.</td><td>Tanmay Dutta</td><td>00712202723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Tanmay Dutta",  roll: "00712202723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>8.</td><td>Vaidehi Sharma</td><td>00812202723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Vaidehi Sharma",  roll: "00812202723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
    </>
  );
  break;

case "2025 Odd Semester - IT-I 1st Year Programming in C":
  studentRows = (
    <>
      <tr><td>1.</td><td>Anshika Jha</td><td>00112302723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Anshika Jha",  roll: "00112302723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>2.</td><td>Aryan Goel</td><td>00212302723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Aryan Goel",  roll: "00212302723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>3.</td><td>Harleen Kaur</td><td>00312302723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Harleen Kaur",  roll: "00312302723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>4.</td><td>Pranjal Bhardwaj</td><td>00412302723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Pranjal Bhardwaj",  roll: "00412302723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>5.</td><td>Rehan Khan</td><td>00512302723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Rehan Khan",  roll: "00512302723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>6.</td><td>Ritika Chauhan</td><td>00612302723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Ritika Chauhan",  roll: "00612302723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>7.</td><td>Siddharth Raj</td><td>00712302723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Siddharth Raj",  roll: "00712302723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>8.</td><td>Vanya Nair</td><td>00812302723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Vanya Nair",  roll: "00812302723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
    </>
  );
  break;
  case "2025 Even Semester - CSE-II 1st Year Programming in C":
  studentRows = (
    <>
      <tr><td>1.</td><td>Aditya Narang</td><td>00112402723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Aditya Narang",  roll: "00112402723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>2.</td><td>Ananya Chauhan</td><td>00212402723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Ananya Chauhan",  roll: "00212402723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>3.</td><td>Bhavya Arora</td><td>00312402723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Bhavya Arora",  roll: "00312402723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>4.</td><td>Darpan Sethi</td><td>00412402723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Darpan Sethi",  roll: "00412402723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>5.</td><td>Jasmine Pahuja</td><td>00512402723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Jasmine Pahuja",  roll: "00512402723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>6.</td><td>Karthik Anand</td><td>00612402723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Karthik Anand",  roll: "00612402723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>7.</td><td>Neha Kapoor</td><td>00712402723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Neha Kapoor",  roll: "00712402723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
      <tr><td>8.</td><td>Raghav Awasthi</td><td>00812402723</td><td><i className="fas fa-edit action-icon edit-icon" title="Edit"  onClick={() => navigate("/editstudent", { state: { name: "Raghav Awasthi",  roll: "00812402723"  }})} /><i className="fas fa-trash action-icon delete-icon" title="Delete" /></td></tr>
    </>
  );
  break;


    default:
      studentRows = (
        <tr>
          <td colSpan="4">No student data found for this class.</td>
        </tr>
      );
  }

  return (
    <>
      <div className="list">
        <h2 className="studenttableheading">
          {selectedSemester} - {selectedClass}
        </h2>

        <table className="studenttable">
          <thead>
            <tr>
              <th>S No.</th>
              <th>Name</th>
              <th>Roll Number</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>{studentRows}</tbody>
        </table>
<div className='addstudentbuttoncontainer'>
        <div className="addstudentbutton">
          <Link to="/addstudent">
            <button className="addstudent">Add Student</button>
          </Link>
        
         <div className="addstudentbutton">
    <Link 
      to="/attendance"
      state={{
        selectedSemester: selectedSemester,
        selectedClass: selectedClass,
      }}
    >
      <button className="addstudent">Mark Attendance</button>
    </Link>
  </div>
          <div className="addstudentbutton">
          <Link to="/report"
           state={{
    selectedSemester: selectedSemester,
    selectedClass: selectedClass,
  }}>
            <button  className="addstudent">Attendance Report</button>
          </Link>
        </div>
    
          
        </div>
        </div>
      </div>
    </>
  );
}

export default StudentList;
