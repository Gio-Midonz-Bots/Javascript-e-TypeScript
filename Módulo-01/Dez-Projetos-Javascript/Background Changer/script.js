let btnChange = document.getElementById('btn-change')
let dark_theme = false;
function change_background(){
    if(dark_theme === false){
        dark_theme = true;
        document.body.style.background = "#EBDFDD";
    }else{
        dark_theme = false;
        document.body.style.background = "#3b3b3b"
    }
}