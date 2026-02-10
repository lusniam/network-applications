/*
// Utworzenie obiektu xhr:
const xhr = new XMLHttpRequest();

function pobierzDane(nazwaPliku) {
    if (xhr) {
        var url = "http://localhost/dane/" + nazwaPliku + ".txt";
        xhr.open("GET", url);
        xhr.addEventListener("readystatechange", function () {
            if (xhr.readyState === 4) {
                document.getElementById("s1").innerHTML = xhr.responseText;
            }
        });
        xhr.send(null);
    }
}

// Obsługa kliknięcia przycisków nawigacyjnych
document.getElementById("b1").addEventListener("click", function () {
    pobierzDane("info");
});

document.getElementById("b2").addEventListener("click", function () {
    pobierzDane("act");
});

document.getElementById("b3").addEventListener("click", function () {
    pobierzDane("gal");
});

document.getElementById("b4").addEventListener("click", function () {
    pobierzDane("form");
});
*/

//Skrypt z Fetch API 
//sprawdź czy DOM został załadowany: 
document.addEventListener("DOMContentLoaded", function() {
    //obsługa zdarzenia kliknięcia na b1:
    var but1 = document.getElementById("b1");
    but1.addEventListener('click', function(){ 
        fetch("http://localhost/dane/info.txt")
            .then(response => response.text())
            .then(dane => {
                document.getElementById("s1").innerHTML = dane;
            });
    },
    false);          
    //obsługa zdarzenia kliknięcia na b2: 
    var but2 = document.getElementById("b2");
    but2.addEventListener('click', function(){
        fetch("http://localhost/dane/act.txt")
            .then(response => response.text())
            .then(dane => {
                document.getElementById("s1").innerHTML = dane;
            });
    },
    false);  
    //obsługa zdarzenia kliknięcia na b3: 
    var but3 = document.getElementById("b3");
    but3.addEventListener('click', function(){
        fetch("http://localhost/dane/gal.txt")
            .then(response => response.text())
            .then(dane => {
                document.getElementById("s1").innerHTML = dane;
            });
    },
    false);  
    //obsługa zdarzenia kliknięcia na b4: 
    var but4 = document.getElementById("b4");
    but4.addEventListener('click', function(){
        fetch("http://localhost/dane/form.txt")
            .then(response => response.text())
            .then(dane => {
                document.getElementById("s1").innerHTML = dane;
            });
    },
    false);  
});