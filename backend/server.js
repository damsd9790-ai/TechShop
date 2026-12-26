const express = require('express');
const app = express();

const pool = require('./src/config/db.js');
const authRoutes = require('./src/routes/authRoutes');

const PORT = process.env.PORT || 3000;
const { verifyToken } = require('./src/middlewares/authMiddleware.js');

const {
    verifyAdmin
} = require('./src/middlewares/authMiddleware.js');

const productRoutes = require('./src/routes/productRoutes');
// Middleware
app.use(express.json());
app.use('/api/products', productRoutes);

// Routes d'authentification
app.use('/api/auth', authRoutes);

// Accueil
app.get('/', (req, res) => {
    res.send('Bienvenue sur le serveur backend de TechShop !');
});

app.get('/api/protected', verifyToken, (req, res) => {
    res.json({
        message: 'Accès autorisé !',
        user: req.user
    });
});
// Produits (temporairement en dur)
app.get('/produits', (req, res) => {
    const produits = [
        {
            id: 1,
            name: "Samsung Galaxy S21",
            price: 200000,
            stock: 10
        },
        {
            id: 2,
            name: "Apple iPhone 13",
            price: 300000,
            stock: 5
        },
        {
            id: 3,
            name: "Xiaomi Mi 11",
            price: 150000,
            stock: 20
        }
    ];

    res.json(produits);
});

// Test PostgreSQL
app.get('/test-db', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');

        res.json({
            message: 'PostgreSQL connecté !',
            date: result.rows[0].now
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Erreur de connexion'
        });
    }
});

// Création d'une commande
app.post('/commande', (req, res) => {
    const commande = req.body;

    res.json({
        message: 'Commande reçue avec succès !',
        commande
    });
});

app.get('/api/admin', verifyToken, verifyAdmin, (req, res) => {
    res.json({
        message: 'Bienvenue dans votre espace administrateur !'
    });
});

// Démarrage du serveur (une seule fois)
app.listen(PORT, () => {
    console.log(`Serveur TechShop démarré sur http://localhost:${PORT}`);
});

