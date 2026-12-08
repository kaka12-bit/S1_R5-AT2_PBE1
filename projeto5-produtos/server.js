const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3005;

app.get('/produtos/:pagina', (req, res) => {
    try {
        const caminhoArquivo = path.join(__dirname, 'produtos.json');

        const dados = fs.readFileSync(caminhoArquivo, 'utf8');

        const produtos = JSON.parse(dados);

        const pagina = Number(req.params.pagina);

        if (!Number.isInteger(pagina) || pagina < 1 || pagina > 3) {
            return res.status(404).json({
                mensagem: 'Página não encontrada'
            });
        }

        const quantidadePorPagina = 10;

        const inicio = (pagina - 1) * quantidadePorPagina;

        const fim = inicio + quantidadePorPagina;

        const resultado = produtos.slice(inicio, fim);

        if (resultado.length === 0) {
            return res.status(404).json({
                mensagem: 'Página não encontrada'
            });
        }

        res.status(200).json(resultado);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao ler o arquivo de produtos.'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
