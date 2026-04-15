function celsius_fahrenheit(){
let celsius = document.getElementById("Celsius").value;
let fahrenheit = (celsius * 9/5) + 32;
document.getElementById("Fahrenheit").value = fahrenheit;

}
 function fahrenheit_celsius(){
    let fahrenheit = document.getElementById("Fahrenheit").value;
    let  celsius = (fahrenheit - 32) * 5/9;
    document.getElementById("Celsius").value = celsius;
}