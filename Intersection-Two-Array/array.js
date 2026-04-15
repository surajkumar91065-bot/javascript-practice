const array1 = ["papaya","orange","apple"];
const array2 = ["apple","kiwi","guava"];
function intersection(){
    let common = array1.filter((x) => array2.includes(x));
   document.getElementById("result").innerHTML = common;
}
