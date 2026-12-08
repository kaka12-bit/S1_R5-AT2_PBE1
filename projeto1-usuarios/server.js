const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

app.get('/usuarios', (req, res) => {
    try {
        const caminhoArquivo = path.join(__dirname, 'usuarios.json');

        const dados = fs.readFileSync(caminhoArquivo, 'utf8');

        const usuarios = JSON.parse(dados);

        res.status(200).json(usuarios);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao ler o arquivo de usuários.'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});