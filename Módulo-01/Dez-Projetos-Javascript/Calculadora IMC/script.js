
function calc_IMC(){
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;
    
    let IMC =  peso / (altura * altura);
    let resultadoFInal = IMC.toFixed(1)

    //document.getElementById("resultado").innerHTML = "O resultado é: " + resultadoFInal
    if(resultadoFInal <18.5){
        document.getElementById("resultado").innerHTML = "Abaixo do peso! ";

    }else if(resultadoFInal <= 24.9){
        document.getElementById("resultado").innerHTML = "Peso Normal!"
    }else if(resultadoFInal <= 29.9){
        document.getElementById("resultado").innerHTML = "Excesso de peso!"
    }else if(resultadoFInal <=34.9){
        document.getElementById("resultado").innerHTML = "Obesidade classe 1!"
    }else if(resultadoFInal <=39.9){
        document.getElementById("resultado").innerHTML = "Obesidade classe 2!"
    }else{
        document.getElementById("resultado").innerHTML = "Obesidade classe 3!"
    }
}