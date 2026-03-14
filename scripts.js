function calcularIMC(){
   
    //INPUT

    let alturaCms = document.getElementById("altura").value;
    let pesoKgs = document.getElementById("peso").value;


    //PROCESS

    let alturaMts = alturaCms * 0.01
    let imcA = pesoKgs / (alturaMts * alturaMts);
    let imc = imcA.toString().slice(0,4);

    //OUTPUT

    document.getElementById("seuIMC").textContent = "Seu IMC é: " + imc;
 
}

