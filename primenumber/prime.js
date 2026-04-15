function prime(){

    let a =  parseInt(document.getElementById("num").value);
    let isPrime = true;

    for(let i = 2; i<a; i++){
        if(a % i === 0){
            isPrime = false;
            break;
        } 
    }

    if(isPrime === true){
        document.getElementById("result").innerHTML = "Prime";
    }
    else{
        document.getElementById("result").innerHTML = "not prime";
    }
   

}
   


