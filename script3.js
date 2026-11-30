
// 1. Variables and Scope

var bankName = "Secure Bank Ltd.";
let customerType = "Regular Customer";
const minimumIncome = 25000;

function showVariables() {

    var message = "Welcome to " + bankName;

    console.log(message);
    console.log(customerType);
    console.log(minimumIncome);

    if (true) {
        let blockMessage = "Block Scope Variable";
        console.log(blockMessage);
    }
}

showVariables();


// 2. Loan Eligibility using if-else and Nested if

function checkLoan() {

    let income = Number(document.getElementById("income").value);
    let loan = Number(document.getElementById("loan").value);

    let result = document.getElementById("loanResult");

    if (income <= 0 || loan <= 0) {
        result.innerHTML = "Enter valid values.";
    }

    else if (income >= minimumIncome) {

        if (loan <= income * 60) {
            result.innerHTML = "You are eligible for the loan.";
        }

        else {
            result.innerHTML = "Loan amount is too high.";
        }
    }

    else {
        result.innerHTML = "You are not eligible for the loan.";
    }
}


// 3. EMI Calculation using Function

function calculateEMIValue(principal, rate, years) {

    let monthlyRate = rate / (12 * 100);
    let months = years * 12;

    if (monthlyRate == 0) {
        return principal / months;
    }

    let emi = principal * monthlyRate *
        Math.pow(1 + monthlyRate, months) /
        (Math.pow(1 + monthlyRate, months) - 1);

    return emi;
}

function calculateEMI() {

    let loan = Number(document.getElementById("loan").value);
    let rate = Number(document.getElementById("rate").value);
    let years = Number(document.getElementById("years").value);

    let result = document.getElementById("emiResult");

    if (loan <= 0 || rate < 0 || years <= 0) {
        result.innerHTML = "Enter valid values.";
        return;
    }

    let emi = calculateEMIValue(loan, rate, years);

    result.innerHTML = "Monthly EMI: Rs. " + emi.toFixed(2);
}


// 4. Simple Interest using Arithmetic Operators

function calculateSimpleInterest(p, r, t) {

    return (p * r * t) / 100;
}

function calculateInterest() {

    let p = Number(document.getElementById("principal").value);
    let r = Number(document.getElementById("simpleRate").value);
    let t = Number(document.getElementById("time").value);

    let result = document.getElementById("interestResult");

    if (p <= 0 || r < 0 || t <= 0) {
        result.innerHTML = "Enter valid values.";
    }

    else {

        let interest = calculateSimpleInterest(p, r, t);

        let total = p + interest;

        result.innerHTML =
            "Simple Interest: Rs. " + interest.toFixed(2) +
            "<br>Total Amount: Rs. " + total.toFixed(2);
    }
}


// 5. Account Utility using Switch and While Loop

function showAccountSummary() {

    let type = document.getElementById("accountType").value;

    let balance = Number(document.getElementById("balance").value);

    let amount = Number(document.getElementById("transaction").value);

    let result = document.getElementById("accountResult");

    if (balance < 0 || amount < 0 ||
        document.getElementById("balance").value == "" ||
        document.getElementById("transaction").value == "") {

        result.innerHTML = "Enter valid account details.";
        return;
    }

    let accountName;

    // Switch Statement

    switch (type) {

        case "savings":
            accountName = "Savings Account";
            break;

        case "current":
            accountName = "Current Account";
            break;

        case "salary":
            accountName = "Salary Account";
            break;

        default:
            accountName = "Unknown Account";
    }

    let message = "";

    // Logical and Relational Operators

    if (amount > 0 && amount <= balance) {

        balance -= amount;

        message = "Withdrawal Successful.";
    }

    else if (amount == 0) {

        message = "No transaction made.";
    }

    else {

        message = "Insufficient Balance.";
    }

    // While Loop

    let i = 1;
    let summary = "";

    while (i <= 3) {

        summary += "Summary " + i + ": Rs. " +
            balance.toFixed(2) + "<br>";

        i++;
    }

    // Conditional Operator

    let status = balance >= 5000 ?
        "Sufficient Balance" : "Low Balance";

    result.innerHTML =
        "Account Type: " + accountName +
        "<br>" + message +
        "<br>Updated Balance: Rs. " + balance.toFixed(2) +
        "<br>Status: " + status +
        "<br><br>" + summary;
}


// 6. Interest Table using For and Do-While Loops

function generateInterestTable() {

    let p = Number(document.getElementById("principal").value);

    let r = Number(document.getElementById("simpleRate").value);

    let result = document.getElementById("tableResult");

    if (p <= 0 || r < 0 ||
        document.getElementById("principal").value == "" ||
        document.getElementById("simpleRate").value == "") {

        result.innerHTML = "Enter principal and interest rate first.";
        return;
    }

    let table = "<table>";

    table += "<tr><th>Year</th>";
    table += "<th>Interest</th>";
    table += "<th>Total Amount</th></tr>";

    // For Loop

    for (let year = 1; year <= 5; year++) {

        let interest = calculateSimpleInterest(p, r, year);

        let total = p + interest;

        table += "<tr>";

        table += "<td>" + year + "</td>";
        table += "<td>" + interest.toFixed(2) + "</td>";
        table += "<td>" + total.toFixed(2) + "</td>";

        table += "</tr>";
    }

    table += "</table>";

    // Do-While Loop

    let i = 1;

    let reminder = "<p>Review Reminders: ";

    do {

        reminder += i + " ";

        i++;

    } while (i <= 3);

    reminder += "</p>";

    result.innerHTML = table + reminder;
}
