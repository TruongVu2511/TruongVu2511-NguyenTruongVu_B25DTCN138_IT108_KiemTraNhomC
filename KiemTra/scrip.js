let students = JSON.parse(localStorage.getItem("students")) || [];
// let students = [
//     {serial: 1,id: "SV001",name: "Lê Văn A",email: "lva@gmail.com",score: 8,result:"pass"},
//     {serial: 2,id: "SV002",name: "Lê Văn B",email: "lvb@gmail.com",score: 4,result:"failed"}
// ];

function renderStudent(students){
    let renderList = document.getElementById("listStudent");
    let html = ``
    students.forEach(student => {
        let result = students.score >= 5 ? "pass":"failed";
        html +=`<tr>
             <td>${student.serial}</td>
             <td>${student.id}</td>
             <td>${student.name}</td>
             <td>${student.email}</td>
             <td>${student.score}</td>
             <td>${student.result}</td>
        </tr>`

    })
    renderList.innerHTML = html
    localStorage.setItem("students",JSON.stringify(students));
   
}

renderStudent(students);

function addStudent(){
    let id = document.getElementById("studentId");
    let name = document.getElementById("studentName");
    let email = document.getElementById("studentEmail");
    let score = document.getElementById("studentScore");
    
    if(id === ""){
        alert("Mã sinh viên không được để trống");
    }
    if(name === ""){
        alert("Tên sinh viên không được để trống");
    }
    if(email === ""){
        alert("email không được để trống");
    }
    let newStudent = {
        id: id,
        name: name,
        email: email,
        score: score,
    }
    students.push(newStudent);
    document.getElementById("studentId").value = "";
    document.getElementById("studentName").value = "";
    document.getElementById("studentEmail").value = "";
    document.getElementById("studentScore").value = "";

    localStorage.setItem("students",JSON.stringify(students));
    renderStudent(students);
}
addStudent();