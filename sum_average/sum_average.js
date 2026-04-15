const array = [];
function sumaverage(){
let x = document.getElementById("placeholder").value;
 array.push(x);
 let sum = 0;
 for(let i=0; i<array.length; i++){
 sum += parseInt(array[i])
}
document.getElementById("result").innerHTML ="total sum" +sum;
let avg = sum/array.length;
document.getElementById("result1").innerHTML ="average" +avg;

};
