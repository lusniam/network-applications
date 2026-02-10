class Koszyk {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('items')) || [];
    }

    zapiszProdukt() {
        var nazwa = document.getElementById("nazwa").value;
        if (nazwa === "") {
            alert("Nazwa produktu nie może być pusta.");
            return;
        }
        var cena = document.getElementById("cena").value;
        if (cena === "") {
            alert("Cena produktu nie może być pusta.");
            return;
        }
        var kolor = document.getElementById("kolor").value;
        if (kolor === "") {
            alert("Kolor produktu nie może być pusty.");
            return;
        }
        var liczbaSztuk = document.getElementById("liczbaSztuk").value
        if (liczbaSztuk === "") {
            alert("Liczba sztuk produktu nie może być pusta.");
            return;
        }
        var item = {
            nazwa: nazwa,
            cena: cena,
            kolor: kolor,
            liczbaSztuk: liczbaSztuk
        }
        document.getElementById("nazwa").value = "";
        document.getElementById("cena").value = "";
        document.getElementById("kolor").value = "";
        document.getElementById("liczbaSztuk").value = ""
        this.items.push(item);
        localStorage.setItem('items', JSON.stringify(this.items));
    }

    wyswietlKoszyk() {
        document.getElementById('wyszukaj').value = "";
        if (this.items && this.items.length > 0) {
            var output = "<table border='1'>";
            output += "<tr><th>Nazwa</th><th>Cena</th><th>Kolor</th><th>Liczba sztuk</th><th>Akcje</th></tr>"
            for (var i = 0; i < this.items.length; i++) {
                output += "<tr>";
                output += "<td>" + this.items[i].nazwa + "</td>";
                output += "<td>" + this.items[i].cena + "</td>";
                output += "<td>" + this.items[i].kolor + "</td>";
                output += "<td>" + this.items[i].liczbaSztuk + "</td>";
                output += '<td><button id="button' + i + '">Usuń</button></td>';
                output += "</tr>";
            }
            output += "</table>";
            document.getElementById('koszyk').innerHTML = output;
            for(var i = 0; i < this.items.length; i++) {
                document.getElementById("button" + i).addEventListener("click", function() {
                    console.log(i);
                    this.usunProdukt(i);
                });
            }
        } else {
            document.getElementById('koszyk').innerHTML = "Brak produktów w koszyku.";
        }
    }

    usunProdukt(index) {
        if (this.items && this.items.length > index) {
            this.items.splice(index, 1);
            localStorage.setItem('items', JSON.stringify(this.items));
            if (document.getElementById("wyszukaj").value === "") {
                this.wyswietlKoszyk();
            }
            else {
                this.wyszukajProdukt();
            }
        }
    }

    usunWszystkieProdukty() {
        localStorage.removeItem('items');
        this.items = [];
        this.wyswietlKoszyk();
    }

    wyszukajProdukt() {
        var szukanyProdukt = document.getElementById("wyszukaj").value
        if (this.items && this.items.length > 0) {
            var wyniki = this.items.filter(function (item) {
                return item.nazwa.substr(0,szukanyProdukt.length) === szukanyProdukt;
            })
            if (wyniki.length > 0) {
                var output = "<table border='1'>";
                output += "<tr><th>Nazwa</th><th>Cena</th><th>Kolor</th><th>Liczba sztuk</th><th>Akcje</th></tr>"
                for (var i = 0; i < wyniki.length; i++) {
                    output += "<tr>";
                    output += "<td>" + wyniki[i].nazwa + "</td>";
                    output += "<td>" + wyniki[i].cena + "</td>";
                    output += "<td>" + wyniki[i].kolor + "</td>";
                    output += "<td>" + wyniki[i].liczbaSztuk + "</td>";
                    output += "<td><button onclick='usunProdukt(" + i + ")'>Usuń</button></td>";
                    output += "</tr>";
                }
                output += "</table>";
                document.getElementById('koszyk').innerHTML = output;
            } else {
                document.getElementById('koszyk').innerHTML = "Brak produktów o podanej nazwie w koszyku.";
            }
        } else {
        document.getElementById('koszyk').innerHTML = "Brak produktów w koszyku.";
        }
    }
}

document.addEventListener("DOMContentLoaded", function() {
    var koszyk = new Koszyk();
    document.getElementById("zapisz").addEventListener("click", function() {
        koszyk.zapiszProdukt();
        koszyk.wyswietlKoszyk();
    });
    document.getElementById("wyswietl").addEventListener("click", function() {
        koszyk.wyswietlKoszyk();
    });
    document.getElementById("usun").addEventListener("click", function() {
        koszyk.usunWszystkieProdukty();
    });
    document.getElementById("wyszukaj").addEventListener("keyup", function() {
        koszyk.wyszukajProdukt();
    });
});