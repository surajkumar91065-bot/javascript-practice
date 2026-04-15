const number1 = [2,4,5,9];
const number2 = [3,6,1];
function mergarray(){
 
    let merged = number1.concat(number2);
    
    document.getElementById("result").innerHTML= "Merged Array" + merged;

    let accending = merged.sort(function(a,b) {return a-b});

    document.getElementById("result1").innerHTML= "Sorted Array" + accending;
    };