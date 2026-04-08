let students = JSON.parse(localStorage.getItem("students")) || {};

// Add student
function addStudent() {
    let roll = document.getElementById("roll").value;
    let name = document.getElementById("name").value;
    let grade = document.getElementById("grade").value;
    let info = document.getElementById("info").value;

    students[roll] = { name, grade, info };
    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
}

// Search student
function searchStudent() {
    let roll = document.getElementById("searchRoll").value;
    let student = students[roll];

    if (student) {
        document.getElementById("result").innerText =
            `Name: ${student.name}, Grade: ${student.grade}, Info: ${student.info}`;
    } else {
        document.getElementById("result").innerText = "Student not found";
    }
}

// Display all students
function displayStudents() {
    let table = document.getElementById("table");

    table.innerHTML = `
    <tr>
        <th>Roll</th>
        <th>Name</th>
        <th>Grade</th>
        <th>Info</th>
    </tr>`;

    for (let roll in students) {
        let row = `<tr>
            <td>${roll}</td>
            <td>${students[roll].name}</td>
            <td>${students[roll].grade}</td>
            <td>${students[roll].info}</td>
        </tr>`;
        table.innerHTML += row;
    }
}

// Load data on start
displayStudents();