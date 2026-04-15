function Tip_calculator(){
    let amount = parseInt(document.getElementById("amount").value);
    let tippercent = parseInt(document.getElementById("percent").value);
    

    let percent = (amount * tippercent) /100;
    let gst = (amount * 18)/100;
    let total = amount + percent + gst;

    document.getElementById("amount1").innerHTML = "Amount:-  " + amount;
    document.getElementById("percent2").innerHTML = "percent:-  " + percent;
    document.getElementById("gst").innerHTML = "gst:-   " + gst;
    document.getElementById("total").innerHTML = "total:- " + total;
}
