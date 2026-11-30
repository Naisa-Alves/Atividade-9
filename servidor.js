const express = require('express');
const path = require('path');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = 80;

const uri = process.env.MONGO_URI || 'SUA_STRING_DE_CONEXAO_MONGODB';
const client = new MongoClient(uri);
let postsCollection;

async function conectarBanco() {
  await client.connect();
  const db = client.db('blog_db');
  postsCollection = db.collection('posts');
  console.log('Conectado ao MongoDB');
}

//cadastrar um novo post no banco de dados
async function criarPost(postData) {
  return postsCollection.insertOne({
    titulo: postData.titulo,
    resumo: postData.resumo,
    conteudo: postData.conteudo,
    criadoEm: new Date()
  });
}

// Read: buscar todos os posts no banco de dados
async function buscarPosts() {
  return postsCollection.find({}).sort({ _id: -1 }).toArray();
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Rota '/' direcionando para Projetos
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Project.html'));
});

//Rota '/blog' renderizando blog.ejs com posts do MongoDB
app.get('/blog', async (req, res) => {
  try {
    const posts = await buscarPosts();
    res.render('blog', { posts });
  } catch (err) {
    res.status(500).send('Erro ao buscar posts no banco de dados.');
  }
});

// Formulário de cadastro de post
app.get('/cadastrar_post', (req, res) => {
  res.sendFile(path.join(__dirname, 'cadastrar_post.html'));
});

app.post('/cadastrar_post', async (req, res) => {
  try {
    await criarPost(req.body);
    res.redirect('/blog');
  } catch (err) {
    res.status(500).send('Erro ao cadastrar post no banco de dados.');
  }
});

//Servidor na porta 80
conectarBanco()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Erro ao conectar no MongoDB:', err);
  });
