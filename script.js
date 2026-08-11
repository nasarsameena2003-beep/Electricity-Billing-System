function calculateBill() {

    const customerName = document.getElementById("customerName").value.trim();
    const accountNumber = document.getElementById("accountNumber").value.trim();

    const previousReading = Number(
        document.getElementById("previousReading").value
    );

    const currentReading = Number(
        document.getElementById("currentReading").value
    );

    // Validate customer details
    if (customerName === "" || accountNumber === "") {
        alert("Please enter customer name and account number.");
        return;
    }

    // Validate meter readings
    if (
        isNaN(previousReading) ||
        isNaN(currentReading) ||
        previousReading < 0 ||
        currentReading < 0
    ) {
        alert("Please enter valid meter readings.");
        return;
    }

    if (currentReading < previousReading) {
        alert("Current reading cannot be less than previous reading.");
        return;
    }

    // Calculate units
    const units = currentReading - previousReading;

    let energyCharge = 0;

    /*
        Electricity tariff:

        0 - 30 units       = Rs. 10 per unit
        31 - 60 units      = Rs. 15 per unit
        61 - 90 units      = Rs. 20 per unit
        Above 90 units     = Rs. 30 per unit
    */

    let remainingUnits = units;

    let firstSlab = Math.min(remainingUnits, 30);
    energyCharge += firstSlab * 10;
    remainingUnits -= firstSlab;

    let secondSlab = Math.min(Math.max(remainingUnits, 0), 30);
    energyCharge += secondSlab * 15;
    remainingUnits -= secondSlab;

    let thirdSlab = Math.min(Math.max(remainingUnits, 0), 30);
    energyCharge += thirdSlab * 20;
    remainingUnits -= thirdSlab;

    let fourthSlab = Math.max(remainingUnits, 0);
    energyCharge += fourthSlab * 30;

    // Fixed service charge
    const serviceCharge = 150;

    // Tax 5%
    const tax = (energyCharge + serviceCharge) * 0.05;

    // Final amount
    const total = energyCharge + serviceCharge + tax;

    // Generate bill number
    const billNumber = "EB" + Date.now().toString().slice(-6);

    // Current date
    const date = new Date().toLocaleDateString();

    // Display bill
    document.getElementById("bill").innerHTML = `
        <div class="bill-header">
            <h3>⚡ ELECTRICITY BILL</h3>
            <p>Bill No: ${billNumber}</p>
            <p>Date: ${date}</p>
        </div>

        <div class="customer-info">
            <p><strong>Customer Name:</strong> ${customerName}</p>
            <p><strong>Account Number:</strong> ${accountNumber}</p>
        </div>

        <table class="bill-table">
            <tr>
                <th>Description</th>
                <th>Amount</th>
            </tr>

            <tr>
                <td>Previous Meter Reading</td>
                <td>${previousReading}</td>
            </tr>

            <tr>
                <td>Current Meter Reading</td>
                <td>${currentReading}</td>
            </tr>

            <tr>
                <td>Total Units Consumed</td>
                <td>${units} Units</td>
            </tr>

            <tr>
                <td>Energy Charge</td>
                <td>Rs. ${energyCharge.toFixed(2)}</td>
            </tr>

            <tr>
                <td>Service Charge</td>
                <td>Rs. ${serviceCharge.toFixed(2)}</td>
            </tr>

            <tr>
                <td>Tax (5%)</td>
                <td>Rs. ${tax.toFixed(2)}</td>
            </tr>
        </table>

        <div class="total">
            Total Amount: Rs. ${total.toFixed(2)}
        </div>

        <p style="text-align:center;">
            Thank you for using our electricity billing service.
        </p>
    `;

    document.getElementById("printBtn").style.display = "inline-block";
}


function clearForm() {

    document.getElementById("customerName").value = "";
    document.getElementById("accountNumber").value = "";
    document.getElementById("previousReading").value = "";
    document.getElementById("currentReading").value = "";

    document.getElementById("bill").innerHTML = `
        <p class="empty">
            Enter customer details and calculate the bill.
        </p>
    `;

    document.getElementById("printBtn").style.display = "none";
}


function printBill() {
    window.print();
}