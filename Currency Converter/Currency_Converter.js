function inrtousd(){
    let inr = document.getElementById("inr").value
    let usd = inr*83;
    document.getElementById("usd").value = usd;
}
function usdtoinr(){
    let usd = document.getElementById("usd").value
    let inr = usd/83;
    document.getElementById("inr").value = inr;
}