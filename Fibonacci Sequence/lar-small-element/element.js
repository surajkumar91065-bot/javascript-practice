const num=[];
function element(){
        let x = parseInt(document.getElementById("number").value);
        
        num.push(x);
       
        
        let ascending = num.sort(function(a, b){
            return a-b });
            let small = ascending[0];

            let large = ascending[ascending.length-1];
            document.getElementById("result").innerHTML = "smallest number" + small;
            document.getElementById("result1").innerHTML= "largest number" + large;
                      
}