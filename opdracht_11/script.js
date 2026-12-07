let budget = 61;
let product = 60;

if (budget >= product) {
    document.getElementById("resultaat").innerHTML = "U heeft genoeg geld";
    document.body.style.color = "green";

} else{
    document.getElementById("resultaat").innerHTML = " helaas te weinig geld";
    document.body.style.color = "red";
}

