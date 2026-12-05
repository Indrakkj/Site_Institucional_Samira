const form = document.querySelector('.usuario');

form.addEventListener('submit', async (event) => {
    event.preventDefault(); // Evita que a página recarregue

    // Coleta os dados dos inputs
    const dadosVoluntario = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        cargo: document.getElementById('selecione').value,
        aceitouTermos: document.getElementById('termos').checked
    };

    try {
        // Envia para a API local
        const resposta = await fetch('http://localhost:3000/api/voluntarios', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosVoluntario)
        });

        const resultado = await resposta.json();

        if (resposta.ok) {
            alert(resultado.mensagem);
            form.reset(); // Limpa o formulário após cadastrar
        } else {
            alert('Erro: ' + resultado.erro);
        }
    } catch (erro) {
        console.error('Falha na requisição:', erro);
        alert('Não foi possível conectar ao servidor.');
    }
});
