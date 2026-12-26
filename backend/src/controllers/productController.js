const pool = require('../config/db');

// AFFICHER TOUS LES PRODUITS
exports.getProducts = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM produits ORDER BY id DESC'
        );

        res.json(result.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération des produits.'
        });
    }
};

// AJOUTER UN PRODUIT
exports.createProduct = async (req, res) => {
    try {
        const { name, price, brand, stock, category } = req.body;

        if (!name || price == null || stock == null) {
            return res.status(400).json({
                message: 'Nom, prix et stock obligatoires.'
            });
        }

        if (
            !Number.isInteger(Number(price)) ||
            Number(price) <= 0 ||
            !Number.isInteger(Number(stock)) ||
            Number(stock) < 0
        ) {
            return res.status(400).json({
                message: 'Prix ou stock invalide.'
            });
        }

        const result = await pool.query(
            `INSERT INTO produits (name, price, brand, stock, category)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING *`,
            [name, Number(price), brand || null, Number(stock), category || null]
        );

        res.status(201).json({
            message: 'Produit ajouté avec succès.',
            product: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de l’ajout du produit.'
        });
    }
};

// MODIFIER UN PRODUIT
exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, brand, stock, category } = req.body;

        if (!name || price == null || stock == null) {
            return res.status(400).json({
                message: 'Nom, prix et stock obligatoires.'
            });
        }

        if (
            !Number.isInteger(Number(price)) ||
            Number(price) <= 0 ||
            !Number.isInteger(Number(stock)) ||
            Number(stock) < 0
        ) {
            return res.status(400).json({
                message: 'Prix ou stock invalide.'
            });
        }

        const result = await pool.query(
            `UPDATE produits
             SET name = $1, price = $2, brand = $3,
                 stock = $4, category = $5
             WHERE id = $6
             RETURNING *`,
            [name, Number(price), brand || null, Number(stock), category || null, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Produit introuvable.'
            });
        }

        res.json({
            message: 'Produit modifié avec succès.',
            product: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la modification.'
        });
    }
};

// SUPPRIMER UN PRODUIT
exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM produits WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Produit introuvable.'
            });
        }

        res.json({
            message: 'Produit supprimé avec succès.',
            product: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la suppression.'
        });
    }
};