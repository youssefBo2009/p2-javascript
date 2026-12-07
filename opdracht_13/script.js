
let leeftijd = prompt("wat is je leeftijd?")

if(leeftijd < 18) {
   document.getElementById("toegang").innerHTML = "Je mag hier nog niet naar binnen";
   document.body.style.color = "red";
}

else if(leeftijd < 65){
   document.getElementById("toegang").innerHTML = "Welkom, volwassen bezoeker";
   document.body.style.color = "green";
}

else {
   document.getElementById("toegang").innerHTML = "Welkom senior bezoeker";
   document.body.style.color = "green";
}