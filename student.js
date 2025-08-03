export class Student {
    constructor(name,totalMarks,marksObtained, subjectName,paper) {
        this.name = name;
        this.totalMarks = totalMarks;
        this.marksObtained = marksObtained;
        this.subjectName = subjectName;
        this.paper = paper;
    }
    
    getGrade() {
        if (this.marksObtained >= 90) {
            return "A"
        }
        if (this.marksObtained >= 80) {
            return "B"
        }
        if (this.marksObtained >= 50) {
            return "C"
        }
        if (this.marksObtained >= 40) {
            return "D"
        }
        return "Fail"
}

    createList() {
        let li = document.createElement("li");
        li.className = "list-group-item mb-3";
        li.textContent = ` student ${this.name} -
         and marks obtained  ${this.marksObtained}/ ${this.totalMarks} subject - ${this.subjectName}  Grade: ${this.getGrade()}- 
         ${this.paper}`
        return li;
    }
}