'use strict'

//Christoph Reich

function taschenrechner (Zahl1, Zahl2, Operator) {

    let ausgabe = '';
    let ergebnis;

    if (Operator === "+" ) {
        ergebnis = Zahl1 + Zahl2;
    }

    else if (Operator === "-") {
        ergebnis = Zahl1 - Zahl2;
    }

    else if (Operator === "*") {
        ergebnis = Zahl1 * Zahl2;
    }

    else if (Operator === "/") {
       ergebnis = Zahl1 / Zahl2;
        if (Zahl2 === 0) {
            ausgabe =("Eine Zahl kann nicht durch Null dividiert werden.");
            }
           
    }


     else{
         ausgabe =("Unbekannter Operator:" + Operator +  " Nur + - * / möglich!");
        
    }
    
     ausgabe =("Das Ergebnis von " + Zahl1  +  ""  +  Operator  +  Zahl2 + "" + " ist " + ergebnis + "!");

     document.body.innerHTML += '<p> +ausgabe+ </p>';

}

taschenrechner (10 , 5, "+");
taschenrechner (19 , 32, "-");
taschenrechner (3 , 5, "*");
taschenrechner (100 , 3, "/");
taschenrechner (27 , 0, "/");
taschenrechner (27 , 10, "?");

