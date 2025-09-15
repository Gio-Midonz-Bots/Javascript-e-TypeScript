let change = document.getElementById("btn-change");

let dark_theme = false;

function changer(){
    if(dark_theme == false){
        dark_theme = true;
        document.body.style.background = '#FBFBFA';
    }else{
        dark_theme = false;
        document.body.style.background = '#3F403C';
    }
}

function calcular_palavras(){
    let text = document.getElementById('textarea').value;
    let result = text.split(" ").length;
    document.getElementById('Resultado').innerHTML = "Você tem: " + result + " palavras";
    console.log(result);

}