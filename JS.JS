let tlacitkoElement = document.getElementById("tlacitko");
let tlacitko1Element = document.getElementById("tlacitko1");
let tlacitko2Element = document.getElementById("tlacitko2");

tlacitkoElement.addEventListener('click', secti)

function secti(){
    const cislo1 = parseFloat(tlacitko1Element.value);
    const cislo2 = parseFloat(tlacitko2Element.value);
    const vysledek = cislo1 + cislo2;
    alert("Výsledek je: " + vysledek);
}

    tlacitkoElement.addEventListener('click', secti);

