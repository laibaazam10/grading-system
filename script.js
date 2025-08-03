import { Student } from "./student.js";

function addStudent() {
    let studentNameInput = document.getElementById("studentName").value;
    let totalMarksInput =  parseInt(document.getElementById("totalMarks").value)
    let marksObtainedInput =  parseInt(document.getElementById("marksObtained").value)
    let subjectNameInput = document.getElementById("subjectName").value;
    let paper = document.getElementById("paper").value;
    

    let errorMsg = document.getElementById("errorMsg");
    if (!studentNameInput || !totalMarksInput || !marksObtainedInput || !subjectNameInput) {
        errorMsg.textContent = "Please fill all fields correctly!";
        return;
    } else {
        errorMsg.textContent = "";
        }
    

    let student = new Student(studentNameInput,totalMarksInput,marksObtainedInput,subjectNameInput,paper );
    let studentList = document.getElementById("studentList");
    studentList.appendChild(student.createList());
}


document.addEventListener("DOMContentLoaded",  () => {
    document.querySelector(".btn").addEventListener("click", addStudent);
})
