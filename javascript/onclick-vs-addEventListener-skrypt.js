// onclick

// let przycisk = document.getElementById("przycisk");
// przycisk.onclick = function () { 
//     alert("Przycisk został kliknięty!");
// };

// let przycisk = document.getElementById("przycisk");
// przycisk.onclick = function () { 
//     alert("Kliknięcie - funkcja nr 1"); 
// };
// przycisk.onclick = function () { 
//     alert("Kliknięcie - funkcja nr 2"); 
// };

// addEventListener

// function pokazKomunikat() {
//     alert("Kliknięto przycisk!");
// }
// document.getElementById("przycisk").addEventListener("click", pokazKomunikat);

// Funkcja nr 1: pokazuje alert
// function pokazAlert() {
//     alert("Kliknięto przycisk!");
// }
// // Funkcja nr 2: zmienia kolor tła przycisku
// function zmienKolor() {
//     document.getElementById("przycisk").style.backgroundColor = "lightgreen";
// }
// // Dodajemy obie funkcje do zdarzenia "click"
// let przycisk = document.getElementById("przycisk");
// przycisk.addEventListener("click", pokazAlert);
// przycisk.addEventListener("click", zmienKolor);

// document.getElementById("przycisk").addEventListener("click", function() {
//     alert("Kliknięto przycisk!");
// });

// document.getElementById("przycisk").addEventListener("click", () => {
//     alert("Kliknięto przycisk!");
// });

// document.getElementById("przycisk").addEventListener("click", () => {
//     this.style.backgroundColor = "lightblue"; // Błąd! this nie wskazuje na przycisk!
// });

// removeEventListener

// function pokazKomunikat() { alert("Kliknięto!"); } 
// document.getElementById("przycisk").addEventListener("click", pokazKomunikat); 
// document.getElementById("usun").addEventListener("click", function() { 
//     document.getElementById("przycisk").removeEventListener("click", pokazKomunikat); 
// });

// funkcja anonimowa - removeEventListener

// document.getElementById("przycisk").addEventListener("click", function() {
//     alert("Kliknięto!");
// });
// document.getElementById("usun").addEventListener("click", function() {
    
//     document.getElementById("przycisk").removeEventListener("click", function() {
//     alert("Kliknięto!");});
// });

// Przypisujemy funkcję anonimową do zmiennej
// const reakcjaKlik = function() {
//     alert("Kliknięto przycisk!");
// };
// // Dodajemy funkcję jako listener do przycisku
// document.getElementById("przycisk").addEventListener("click", reakcjaKlik);
// // Dodajemy drugi przycisk, który usuwa zdarzenie
// document.getElementById("usun").addEventListener("click", function() {
//     document.getElementById("przycisk").removeEventListener("click", reakcjaKlik);
// });

// funkcja strzałkowa - removeEventListener

// const klikFunkcja = () => {
//     alert("Kliknięto!");
// };
// document.getElementById("przycisk").addEventListener("click", klikFunkcja);
// document.getElementById("usun").addEventListener("click", () => {
//     document.getElementById("przycisk").removeEventListener("click", klikFunkcja);
// });

// Aby usunąć nasłuchiwanie, stosujemy: removeEventListener("click", funkcja);. 
// Jednak funkcję anonimową lub strzałkową możemy usunąć z obsługi zdarzenia 
// tylko, jeśli wcześniej przypiszemy ją do zmiennej.