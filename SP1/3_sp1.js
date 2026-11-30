
// Function to calculate student result

function calculateResult() {

    // Taking student details
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    // Taking subject marks
    let m1 = Number(document.getElementById("m1").value);
    let m2 = Number(document.getElementById("m2").value);
    let m3 = Number(document.getElementById("m3").value);
    let m4 = Number(document.getElementById("m4").value);
    let m5 = Number(document.getElementById("m5").value);

    let result = document.getElementById("result");

    // Checking valid input
    if (name == "" || roll == "" ||
        document.getElementById("m1").value == "" ||
        document.getElementById("m2").value == "" ||
        document.getElementById("m3").value == "" ||
        document.getElementById("m4").value == "" ||
        document.getElementById("m5").value == "") {

        result.innerHTML = "Please fill all the fields.";
        return;
    }

    if (m1 < 0 || m1 > 100 ||
        m2 < 0 || m2 > 100 ||
        m3 < 0 || m3 > 100 ||
        m4 < 0 || m4 > 100 ||
        m5 < 0 || m5 > 100) {

        result.innerHTML = "Marks must be between 0 and 100.";
        return;
    }

    // Calculating total and percentage
    let total = m1 + m2 + m3 + m4 + m5;

    let percentage = total / 5;

    let grade;
    let status;
    let classification;

    // Checking Pass or Fail
    if (m1 >= 35 && m2 >= 35 && m3 >= 35 &&
        m4 >= 35 && m5 >= 35) {

        status = "PASS";

        // Grade calculation using if-else
        if (percentage >= 90) {
            grade = "A+";
        }
        else if (percentage >= 80) {
            grade = "A";
        }
        else if (percentage >= 70) {
            grade = "B";
        }
        else if (percentage >= 60) {
            grade = "C";
        }
        else if (percentage >= 50) {
            grade = "D";
        }
        else {
            grade = "E";
        }

    }
    else {

        status = "FAIL";
        grade = "F";
    }

    // Student classification
    if (status == "FAIL") {
        classification = "Needs Improvement";
    }
    else if (percentage >= 75) {
        classification = "Distinction";
    }
    else if (percentage >= 60) {
        classification = "First Class";
    }
    else if (percentage >= 50) {
        classification = "Second Class";
    }
    else {
        classification = "Pass Class";
    }

    // Displaying the result
    result.innerHTML =
        "<h3>Student Result</h3>" +
        "Name: " + name + "<br>" +
        "Roll Number: " + roll + "<br>" +
        "Total Marks: " + total + " / 500<br>" +
        "Percentage: " + percentage.toFixed(2) + "%<br>" +
        "Grade: " + grade + "<br>" +
        "Result: " + status + "<br>" +
        "Classification: " + classification;
}
