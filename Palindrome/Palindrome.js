function Palindrome(){
    
    let a = document.getElementById("num").value;  
    let b = a.split('').reverse('').join('')


if(a == b){
    document.getElementById('result').innerHTML = "Pallindrome :" + b;
}
else{
    document.getElementById('result').innerHTML = "Not Palindrome :" + b;
}
}