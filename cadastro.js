function validarCadastro(event) {
    event.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    const tipo = document.getElementById('tipo').value;

    if (!nome || !email || !senha || !tipo) {
        alert("Preencha todos os campos!");
        return false;
    }

    // Simulação de cadastro (substituir por API)
    console.log("Dados enviados:", { nome, email, senha, tipo });
    
    // Feedback visual
    document.getElementById('cadastro_button').textContent = "Cadastrando...";
    
    setTimeout(() => {
        alert("Cadastro realizado! Redirecionando...");
        window.location.href = "index.html";
    }, 1500);

    return true;
}