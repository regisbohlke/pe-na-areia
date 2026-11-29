
import express from 'express';
import dotenv from 'dotenv';
import conectarBanco from './config/conexao.js';
import categoriaRoutes from './routes/categoriaRoutes.js';
import pedidoRoutes from './routes/pedidoRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import produtoRoutes from './routes/produtoRoutes.js';

// Carrega as variáveis do arquivo .env
dotenv.config();

// Inicializa o Express
const app = express();

// Define a porta do servidor
const PORT = process.env.PORT || 3000;

// Configura o EJS como mecanismo de visualização
app.set('view engine', 'ejs');

// Permite receber dados de formulários
app.use(express.urlencoded({ extended: true }));

// Permite receber dados em JSON
app.use(express.json());

// Arquivos públicos (CSS, imagens e JavaScript)
app.use(express.static('public'));

app.use('/admin/categorias', categoriaRoutes);

app.use('/admin/pedidos', pedidoRoutes);

app.use('/admin/dashboard', dashboardRoutes);

app.use('/admin/produtos', produtoRoutes);

// Redireciona para o dashboard
app.get('/', (req, res) => {
    res.redirect('/admin/dashboard');
});

// Inicia o servidor após conectar ao banco
const iniciarServidor = async () => {
    await conectarBanco();

   app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
};

iniciarServidor();
