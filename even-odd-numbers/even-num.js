 const array = [];
 function evennumber(){
    let a = parseInt(document.getElementById("number").value);
    array.push(a);
    
    let even = array.filter((x) => x % 2 == 0);
    document.getElementById("result").innerHTML = "even number:- " +even;
    let odd = array.filter((x) => x % 2 !== 0);
    document.getElementById("result1").innerHTML = "odd number:- " +odd;
}