const express = require('express');
const rotas = require('./controller/rotas');

const app = express();
const PORTA = 3023;

app.use('/', rotas);

app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
