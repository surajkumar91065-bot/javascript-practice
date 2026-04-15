function invoice(){

const { jsPDF } = window.jspdf;
const doc = new jsPDF();

let date = document.getElementById("date").value;
let name = document.getElementById("name").value;
let surname = document.getElementById("surname").value;
let mnumber = document.getElementById("monumber").value;
let Pname = document.getElementById("pname").value;
let ptype = document.getElementById("ptype").value;
let quantity = parseFloat(document.getElementById("que").value)|| 0;
let price = parseFloat(document.getElementById("price").value)|| 0;
let cgst = parseFloat(document.getElementById("cgst").value)|| 0;
let sgst = parseFloat(document.getElementById("sgst").value)|| 0;
// let tprice = parseFloat(document.getElementById("tprice").value);


let subtotal = price * quantity;
let pcgst = (subtotal * cgst)/100;
let psgst = (subtotal * sgst)/100;
let total = subtotal + pcgst + psgst;

document.getElementById("tprice").value = total;

doc.setFontSize(18);
doc.text("INVOICE", 85, 20);

doc.setFontSize(14);
doc.text("Date: " + date, 20, 40);
doc.text("Customer: " + name + " " + surname, 20, 50);
doc.text("Number"  + mnumber, 20, 60);
doc.text("Name"  + Pname, 20, 70);
doc.text("Type"  + ptype, 20, 80);
doc.text("Quantity"  + que, 20, 90);
doc.text("price"  + price, 20,100);

doc.text("Subtotal" + subtotal, 20, 130);
doc.text("CGST" + cgst + "% (" + pcgst + ")", 20, 140);
doc.text("SGST " + sgst + "% (" + psgst+ ")", 20, 150);

doc.setFontSize(14);
doc.text("Total" + total, 20, 170);

doc.save("invoice.pdf");
 




}