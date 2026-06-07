function calcularhipotenusa(){
    let cateto1 = parseFloat(document.getElementById("cateto1").value);
    let cateto2 = parseFloat(document.getElementById("cateto2").value);

    let hipotenusaAlCuadrado =
        Math.pow(cateto1,2)+ Math.pow(cateto2,2);
    
    let hipotenusa = Math.sqrt(hipotenusaAlCuadrado);

    document.getElementById("resultado").innerHTML=
    "la hipotenusa es: " + hipotenusa;

}