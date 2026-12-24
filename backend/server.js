const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());


app.get('/', (req, res) => {
    res.send('bienvenue sur le serveur backend de TechShop !');
});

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

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
