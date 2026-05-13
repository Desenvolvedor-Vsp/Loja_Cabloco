function validarLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const senha = document.getElementById('password').value;
    const errorElement = document.getElementById('login_error');

    // Resetar mensagens anteriores
    errorElement.style.display = 'none';
    errorElement.textContent = '';

    // Validação básica
    if (!email || !senha) {
        showError("Preencha todos os campos!");
        return;
    }

    // Simulação de verificação (substitua por uma chamada real à API)
    const usuariosCadastrados = [
        { email: "artesao@example.com", senha: "senha123" },
        { email: "colaborador@example.com", senha: "caboclo2024" }
    ];

    const usuario = usuariosCadastrados.find(user => user.email === email);

    if (!usuario) {
        showError("Usuário não encontrado. Verifique o e-mail.");
        return;
    }

    if (usuario.senha !== senha) {
        showError("Senha incorreta. Tente novamente.");
        return;
    }

    // Login bem-sucedido (simulação)
    document.getElementById('login_button').textContent = "Entrando...";
    setTimeout(() => {
        window.location.href = "index.html";
    }, 1000);
}

function showError(message) {
    const errorElement = document.getElementById('login_error');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}