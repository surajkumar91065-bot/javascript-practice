const array=[11, 22, 45, 67, 45, 22,];

function dublicate(){

let remove = [...new Set(array)];
document.getElementById("result").innerHTML = JSON.stringify(remove) ;

}