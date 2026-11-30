
// Function to calculate electricity bill

function calculateBill() {

    // Taking consumer details
    let name = document.getElementById("name").value;

    let number = document.getElementById("number").value;

    let units = Number(document.getElementById("units").value);

    let result = document.getElementById("result");

    // Checking input values
    if (name == "" || number == "" ||
        document.getElementById("units").value == "") {

        result.innerHTML = "Please fill all the fields.";
        return;
    }

    if (units < 0) {

        result.innerHTML = "Units cannot be negative.";
        return;
    }

    // Declaring bill variables
    let bill = 0;
    let fixedCharge = 50;

    // Slab-wise tariff calculation

    if (units <= 100) {

        bill = units * 3;

    }

    else if (units <= 200) {

        bill = (100 * 3) +
               (units - 100) * 5;

    }

    else if (units <= 300) {

        bill = (100 * 3) +
               (100 * 5) +
               (units - 200) * 7;

    }

    else {

        bill = (100 * 3) +
               (100 * 5) +
               (100 * 7) +
               (units - 300) * 8;

    }

    // Calculating total bill
    let totalBill = bill + fixedCharge;

    // Displaying electricity bill
    result.innerHTML =
        "<h3>Electricity Bill</h3>" +
        "Consumer Name: " + name + "<br>" +
        "Consumer Number: " + number + "<br>" +
        "Units Consumed: " + units + "<br>" +
        "Energy Charges: Rs. " + bill.toFixed(2) + "<br>" +
        "Fixed Charges: Rs. " + fixedCharge.toFixed(2) + "<br>" +
        "<hr>" +
        "Total Bill Amount: Rs. " + totalBill.toFixed(2);
}
