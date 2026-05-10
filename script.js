
document.addEventListener('DOMContentLoaded', function() {
    
    var botaoTema = document.getElementById('toggle-theme');
    
    botaoTema.onclick = function() { // Alternar o tema do site (Dark/Light Mode)
        document.body.classList.toggle('dark-mode');
    };

    var meuFormulario = document.getElementById('form-contato');
    
    meuFormulario.onsubmit = function(evento) {

        evento.preventDefault(); 

        var nomeInput = document.getElementById('nome').value;
        var emailInput = document.getElementById('email').value;
        var msgInput = document.getElementById('mensagem').value;
        var validaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Valida o formato do e-mail 

        if (nomeInput == "" || msgInput == "") { // Verificação de campos obrigatórios
            alert("Atenção: Você precisa preencher todos os campos.");
            return false;
        }

        if (!validaEmail.test(emailInput)) {
            alert("O e-mail informado não parece ser válido.");
            return false;
        }

        alert("Mensagem enviada com sucesso!");
        meuFormulario.reset(); 
    };
});