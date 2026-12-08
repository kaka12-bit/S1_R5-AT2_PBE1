const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3004;

app.get('/livros', (req, res) => {
    try {
        const caminhoArquivo = path.join(__dirname, 'livros.json');

        const dados = fs.readFileSync(caminhoArquivo, 'utf8');

        const livros = JSON.parse(dados);

        const { titulo, autor, ano } = req.query;

        let resultado = livros;

        if (titulo) {
            resultado = resultado.filter(livro =>
                livro.titulo.toLowerCase().includes(titulo.toLowerCase())
            );
        }

        if (autor) {
            resultado = resultado.filter(livro =>
                livro.autor.toLowerCase().includes(autor.toLowerCase())
            );
        }

        if (ano) {
            resultado = resultado.filter(livro =>
                livro.ano >= Number(ano)
            );
        }

        res.status(200).json(resultado);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao ler o arquivo de livros.'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});