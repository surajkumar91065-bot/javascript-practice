 const array =[];
 function arraysorting(){
    let x = document.getElementById("number").value;
    array.push(x);
    let ascending = array.sort(function(a, b){
      return a-b });
    document.getElementById("result").innerHTML = "ascending:- " +ascending;

    let descending = array.sort(function(a, b){
      return b-a });
    document.getElementById("result1").innerHTML = "descending:- "+descending;

 }