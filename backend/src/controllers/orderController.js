const pool = require('../config/db');

// PASSER UNE COMMANDE
exports.createOrder = async (req, res) => {
    const client = await pool.connect();

    try {
        const { items } = req.body;
        const userId = req.user.id;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: 'Votre panier est vide.'
            });
        }

        await client.query('BEGIN');

        let total = 0;
        const products = [];

        // Vérifier les produits et calculer le total
        for (const item of items) {
            const { product_id, quantity } = item;

            if (!Number.isInteger(product_id) ||
                !Number.isInteger(quantity) ||
                quantity <= 0) {
                throw new Error('Produit ou quantité invalide.');
            }

            const result = await client.query(
                'SELECT * FROM products WHERE id = $1 FOR UPDATE',
                [product_id]
            );

            if (result.rows.length === 0) {
                throw new Error(`Produit ${product_id} introuvable.`);
            }

            const product = result.rows[0];

            if (product.stock < quantity) {
                throw new Error(
                    `Stock insuffisant pour ${product.name}.`
                );
            }

            total += product.price * quantity;

            products.push({
                ...product,
                quantity
            });
        }

        // Créer la commande
        const orderResult = await client.query(
            `INSERT INTO orders (user_id, total)
             VALUES ($1, $2)
             RETURNING *`,
            [userId, total]
        );

        const order = orderResult.rows[0];

        // Enregistrer les articles et diminuer le stock
        for (const product of products) {
            await client.query(
                `INSERT INTO order_items
                 (order_id, product_id, quantity, unit_price)
                 VALUES ($1, $2, $3, $4)`,
                [
                    order.id,
                    product.id,
                    product.quantity,
                    product.price
                ]
            );

            await client.query(
                `UPDATE products
                 SET stock = stock - $1
                 WHERE id = $2`,
                [product.quantity, product.id]
            );
        }

        await client.query('COMMIT');

        res.status(201).json({
            message: 'Commande créée avec succès.',
            order
        });

    } catch (error) {
        await client.query('ROLLBACK');

        console.error(error);

        res.status(400).json({
            message: error.message
        });

    } finally {
        client.release();
    }
};


// CONSULTER MES COMMANDES
exports.getMyOrders = async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await pool.query(
            `SELECT
                o.id AS order_id,
                o.total,
                o.status,
                o.created_at,
                oi.product_id,
                p.name AS product_name,
                oi.quantity,
                oi.unit_price
             FROM orders o
             JOIN order_items oi ON o.id = oi.order_id
             JOIN products p ON oi.product_id = p.id
             WHERE o.user_id = $1
             ORDER BY o.created_at DESC`,
            [userId]
        );

        res.json(result.rows);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Impossible de récupérer vos commandes.'
        });
    }
};