let budget = 100;

let product = prompt("Hoeveel kost het product dat je wilt kopen?")

if (budget >= product) {
    document.getElementById("resultaat").innerHTML = "U heeft genoeg geld";
    document.body.style.color = "green";
} 

else{
    document.getElementById("resultaat").innerHTML = " helaas te weinig geld";
    document.body.style.color = "red";
}

