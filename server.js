// backend/server.js
// API Node.js MÍNIMA para PPI
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

// 1. ROTA PRINCIPAL
app.get('/', (req, res) => {
    res.send('API do Ceia Natalina - PPI');
});

// 2. ROTA DE TESTE
app.get('/teste', (req, res) => {
    res.json({ 
        message: 'API funcionando!',
        projeto: 'Ceia Natalina',
        turma: 'INFO 4V'
    });
});

// 3. ROTA PARA CATEGORIAS (DADOS FIXOS - só para demonstração)
app.get('/categorias', (req, res) => {
    const categorias = [
        {
            id: "comidas",
            nome: "Comidas Típicas", 
            descricao: "Pratos principais da ceia"
        },
        {
            id: "bebidas", 
            nome: "Bebidas",
            descricao: "Drinks e bebidas natalinas"
        },
        {
            id: "sobremesas",
            nome: "Sobremesas",
            descricao: "Doces e sobremesas especiais"
        }
    ];
    res.json(categorias);
});

// 4. INICIA SERVIDOR
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor Node.js rodando em http://localhost:${PORT}`);
});