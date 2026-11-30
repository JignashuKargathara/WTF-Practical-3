
// Function to generate shopping bill

function generateBill() {

    // Taking customer details
    let name = document.getElementById("name").value;

    // Taking product details
    let product = document.getElementById("product").value;

    let price = Number(document.getElementById("price").value);

    let quantity = Number(document.getElementById("quantity").value);

    let result = document.getElementById("result");

    // Checking input values
    if (name == "" || product == "" ||
        document.getElementById("price").value == "" ||
        document.getElementById("quantity").value == "") {

        result.innerHTML = "Please fill all the fields.";
        return;
    }

    if (price <= 0 || quantity <= 0) {

        result.innerHTML = "Enter valid price and quantity.";
        return;
    }

    // Calculating total amount
    let total = price * quantity;

    // Calculating discount (10%)
    let discount = total * 10 / 100;

    // Amount after discount
    let discountedAmount = total - discount;

    // Calculating GST (18%)
    let gst = discountedAmount * 18 / 100;

    // Calculating final amount
    let finalAmount = discountedAmount + gst;

    // Displaying shopping bill
    result.innerHTML =
        "<h2>Shopping Bill</h2>" +
        "Customer Name: " + name + "<br>" +
        "Product Name: " + product + "<br>" +
        "Price per Item: Rs. " + price.toFixed(2) + "<br>" +
        "Quantity: " + quantity + "<br>" +
        "Total Amount: Rs. " + total.toFixed(2) + "<br>" +
        "Discount (10%): Rs. " + discount.toFixed(2) + "<br>" +
        "Amount After Discount: Rs. " + discountedAmount.toFixed(2) + "<br>" +
        "GST (18%): Rs. " + gst.toFixed(2) + "<br>" +
        "<hr>" +
        "Final Payable Amount: Rs. " + finalAmount.toFixed(2);
}
