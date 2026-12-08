const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3003;

app.get('/eventos', (req, res) => {
    try {
        const caminhoArquivo = path.join(__dirname, 'eventos.json');

        const dados = fs.readFileSync(caminhoArquivo, 'utf8');

        const eventos = JSON.parse(dados);

        const dataPesquisada = req.query.data;

        let resultado = eventos;

        if (dataPesquisada) {
            resultado = eventos.filter(evento =>
                evento.data === dataPesquisada
            );
        }

        res.status(200).json(resultado);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao ler o arquivo de eventos.'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});