function addition(){
    let a =  parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);

    let c = a + b ;

     document.getElementById("result").innerHTML = "Addirion of two number:- " + c ;

}
function sub(){
    let a =  parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);

    let c = a - b ;

     document.getElementById("result").innerHTML = "Subtraction of two number:- " + c ;
}
function multply(){
    let a =  parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);

    let c = a * b ;

     document.getElementById("result").innerHTML = "multply of two number:- " + c ;
}
function devision(){
    let a =  parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);

    let c = a / b ;

     document.getElementById("result").innerHTML = "devision of two number:- " + c ;
}



 

let sum = 0;
for(let i = 1; i <= 5; i++){
    sum = sum + i;
}


 for(i=1; i<=5; i++)
 console.log(i)