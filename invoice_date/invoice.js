function invoice() {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();            

    // Get values
    let date = document.getElementById("date").value;
    let name = document.getElementById("name").value;
    let surname = document.getElementById("surname").value;
    let mobile = document.getElementById("monumber").value;
    let pname = document.getElementById("pname").value;
    let ptype = document.getElementById("ptype").value;
    let qty = parseFloat(document.getElementById("que").value) || 0;
    let price = parseFloat(document.getElementById("price").value) || 0;
    let cgst = parseFloat(document.getElementById("cgst").value) || 0;
    let sgst = parseFloat(document.getElementById("sgst").value) || 0;

    // Calculation
    let subtotal = qty * price;
    let cgstAmt = (subtotal * cgst) / 100;
    let sgstAmt = (subtotal * sgst) / 100;
    let total = subtotal + cgstAmt + sgstAmt;

    // Show total
    document.getElementById("tprice").value = total;

    // PDF
    doc.setFontSize(18);
    doc.text("INVOICE", 85, 20);

    doc.setFontSize(12);
    doc.text("Date: " + date, 20, 40);
    doc.text("Customer: " + name + " " + surname, 20, 50);
    doc.text("Mobile: " + mobile, 20, 60);

    doc.text("Product: " + pname, 20, 80);
    doc.text("Type: " + ptype, 20, 90);
    doc.text("Quantity: " + qty, 20, 100);
    doc.text("Price: " + price, 20, 110);

    doc.text("Subtotal: " + subtotal, 20, 130);
    doc.text("CGST: " + cgst + "% (" + cgstAmt + ")", 20, 140);
    doc.text("SGST: " + sgst + "% (" + sgstAmt + ")", 20, 150);

    doc.setFontSize(14);
    doc.text("Total: " + total, 20, 170);

    // Download PDF
    doc.save("invoice.pdf");
}