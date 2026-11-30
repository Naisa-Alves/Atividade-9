const express = require('express');
const path = require('path');

const app = express();
const PORT = 80;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Outras rotas GET e POST aqui...

app.post('/login', (req, res) => {
  const { usuario, senha } = req.body;

  // Exemplo simples de verificação de status do login
  const loginValido = Boolean(usuario && senha);

  res.render('resposta', {
    status: loginValido ? 'Login realizado com sucesso!' : 'Falha no login.',
    usuario
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Project.html'));
});