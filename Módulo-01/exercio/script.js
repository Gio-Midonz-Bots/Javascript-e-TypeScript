function vigiarSubmit(){
    const form = document.querySelector('.form');
    const resultado = document.querySelector('.resultado');

    const pessoas = [];

    function recebeEventoForm(evento){
        evento.preventDefault();
        const nome = form.querySelector('.nome');
        const sobrenome = form.querySelector('.sobrenome');
        const peso = form.querySelector('.peso');
        const altura = form.querySelector('.altura');
        
       
        pessoas.push({
            nome: nome.value,
            sobrenome : sobrenome.value,
            peso : peso.value,
            altura : altura.value
        });
        console.log(pessoas);

        resultado.innerHTML += `<p> O nome pessoa é: ${nome.value}, 
        o sobrenome é: ${sobrenome.value}, o peso é: ${peso.value} e a altura é: ${altura.value}  </p>`
    }

    form.addEventListener('submit', recebeEventoForm);
    
    
};


vigiarSubmit();















// form.onsubmit = function (evento){
//     evento.preventDefault();
//     alert('Foi enviado com sucesso!');
//     console.log('foi enviado!')
// }
// let contador = 1 ;
// console.log(`Form não enviado ${contador}`)
// contador++;