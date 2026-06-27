//=================//
//Botão Tema claro/escuro//

const temaBtn = document.getElementById("temaBtn");

temaBtn.addEventListener("click",() => { document.body.classList.toggle("dark");});

//Validação do Formulário//

const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event){event.preventDefault();
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim()
    //Verificar se todos os campos foram preenchidos

    if(nome ===""|| email ===""|| mensagem===""){alert("Preencha todos os campos.");return}

    //Validação simples de e-mail
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailValido.test(email)){alert("Digite um e-mai válido.");return}

    //Simulação de envio

    alert("Mensagem enviada com sucesso!");

    //limpa os campos

    formulario.reset();


    

});