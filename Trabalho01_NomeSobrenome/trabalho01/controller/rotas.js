const express = require('express');
const router = express.Router();

// Página inicial
router.get('/', (req, res) => {
  res.send('<h1>Bem-vindos!!</h1>');
});

// Página "sobre"
router.get('/sobre', (req, res) => {
  res.send(`
    <h1>Sobre</h1>
    <p>Este é o site institucional da nossa empresa cliente.
    Ele foi criado para apresentar a empresa, seus produtos e serviços.
    O objetivo é facilitar o acesso às informações e aproximar os visitantes do negócio.</p>
  `);
});

// Página de informação do produto, com parâmetros na URL
router.get('/informacao/:id/:produto', (req, res) => {
  const { id, produto } = req.params;
  res.send(`<p>ID: ${id} – Produto: ${produto}</p>`);
});

module.exports = router;
