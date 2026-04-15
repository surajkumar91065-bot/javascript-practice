const number = [];
 function sorting(){
    let x = parseInt(document.getElementById("num").value);
    number.push(x);
    
    let ascending = number.sort(function(a, b){
        return a-b });
        document.getElementById("result").innerHTML = "ascending" + ascending ;

    let descending = number.sort(function(a, b){
        return b-a }); 
        document.getElementById("result1").innerHTML = "descending" + descending;

    }