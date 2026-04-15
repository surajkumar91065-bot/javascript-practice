 const array = [];
 function  mapmethod(){
    let a = parseInt(document.getElementById("number").value);
    array.push(a);
    let double = array.map( (x)  => x * 2);
    document.getElementById("result").innerHTML = "element:- " +double;

 }