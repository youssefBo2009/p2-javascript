let drinken = prompt("wat iemand je drinken: cola, water of koffie");

if(drinken === "cola"){
   document.getElementById("keuze").innerHTML = "Je krijgt een blikje cola 🥤";
}

else if(drinken === "water"){
   document.getElementById("keuze").innerHTML = "Goed bezig, lekker gezond 💧";
}

else{
   document.getElementById("keuze").innerHTML = "Energie incoming ☕";
}