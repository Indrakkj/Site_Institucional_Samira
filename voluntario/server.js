const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Define o caminho completo para o arquivo dados.json na mesma pasta do servidor
const caminhoArquivo = path.join(__dirname, 'dados.json');

// Função auxiliar para ler os dados do arquivo
function lerDados() {
    // Se o arquivo ainda não existir, cria um arquivo com uma lista vazia []
    if (!fs.existsSync(caminhoArquivo)) {
        fs.writeFileSync(caminhoArquivo, JSON.stringify([], null, 2), 'utf-8');
        return [];
    }
    const conteudo = fs.readFileSync(caminhoArquivo, 'utf-8');
    return JSON.parse(conteudo);
}

// Função auxiliar para salvar os dados no arquivo
function salvarDados(lista) {
    // O "null, 2" formata o JSON com indentação para ficar fácil de ler
    fs.writeFileSync(caminhoArquivo, JSON.stringify(lista, null, 2), 'utf-8');
}

// Rota POST para cadastrar um novo voluntário
app.post('/api/voluntarios', (req, res) => {
    const { nome, email, cargo, aceitouTermos } = req.body;

    if (!nome || !email || !cargo || !aceitouTermos) {
        return res.status(400).json({ 
            erro: 'Preencha todos os campos e aceite os termos.' 
        });
    }

    // 1. Lê a lista atual salva no arquivo
    const voluntarios = lerDados();

    // 2. Cria o novo registro
    const novoVoluntario = {
        id: Date.now(), // Gera um ID único baseado no timestamp atual
        nome,
        email,
        cargo,
        dataCadastro: new Date().toISOString()
    };

    // 3. Adiciona na lista e sobrescreve o arquivo dados.json
    voluntarios.push(novoVoluntario);
    salvarDados(voluntarios);

    console.log('Salvo em dados.json:', novoVoluntario);

    return res.status(201).json({
        mensagem: 'Voluntário cadastrado e salvo com sucesso!\nAguarde a mensagem que chegará no seu email.',
        voluntario: novoVoluntario
    });
});

// Rota GET para listar todos os cadastrados direto do arquivo
app.get('/api/voluntarios', (req, res) => {
    const voluntarios = lerDados();
    return res.json(voluntarios);
});

app.listen(3000, () => {
    console.log('API rodando em http://localhost:3000');
});
