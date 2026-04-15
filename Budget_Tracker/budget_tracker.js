const transaction = [];
function budget(){
let text = document.getElementById("text").value;
let amount = document.getElementById("amount").value;
let type ;
if(amount<0){
    type = "expanse";
}else{
    type = "income";
}
transaction.push({
    text : text,
    amount : amount,
    type : type
})
let total = 0;
let income = 0;
let Expanse = 0;
transaction.forEach((x) => {
    total += parseInt(x.amount);
    if(x.type == "income"){
        income += parseInt(x.amount);
    }else{
        Expanse += parseInt(x.amount);
    }
})
document.getElementById("total").innerHTML = total;
document.getElementById("income").innerHTML = income;
document.getElementById("expanse").innerHTML = Expanse;

let list = document.getElementById("list");
let li = document.createElement("li");
let his = document.createTextNode(text + " " + amount);

li.appendChild(his)

list.appendChild(li);


}