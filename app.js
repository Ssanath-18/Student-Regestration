
let students = [];

function registerStudent(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let domain = document.getElementById("domain").value;
    let college = document.getElementById("college").value;
    let course = document.getElementById("course").value;
    let cgpa = document.getElementById("cgpa").value;

    let id = "APP" + (students.length + 1);

    let student = {
        name: name,
        email: email,
        phone: phone,
        domain: domain,
        college: college,
        course: course,
        cgpa: cgpa,
        id: id,
        status: "Pending"
    };

    students.push(student);

    document.getElementById("result").innerHTML =
        "Registration Successful!<br>Your Application ID: " + id;

    console.log(students);

    document.getElementById("studentForm").reset();
}

function checkStatus() {

    let id = document.getElementById("applicationId").value;
    let found = false;

    for (let i = 0; i < students.length; i++) {

        if (students[i].id == id) {

            document.getElementById("statusResult").innerHTML =
                "Name: " + students[i].name +
                "<br>Application ID: " + students[i].id +
                "<br>Domain: " + students[i].domain +
                "<br>Status: " + students[i].status;

            found = true;
            break;
        }
    }

    if (found == false) {
        document.getElementById("statusResult").innerHTML =
            "Application ID Not Found";
    }
}
