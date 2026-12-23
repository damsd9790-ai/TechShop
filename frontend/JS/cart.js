// Déclaration du tableau des produits du panier
let panier = JSON.parse(localStorage.getItem('panier') || '[]');

// Fonction d'affichage des produits du panier
function afficherPanier() {
    // Ciblage des zones des produits du panier
    const zoneProduits = document.querySelector('#cart-items');
    const zoneNombre = document.querySelector('#cart-count');
    const zoneTotal = document.querySelector('#cart-total');

    // Vidage de l'ancien contenu
    zoneProduits.innerHTML = '';

    // Calcul du nombre d'articles et du total
    zoneNombre.textContent = panier.length;
    const total = panier.reduce((somme, produit) => {
        return somme + (produit.price * produit.quantite);
    }, 0);
    zoneTotal.textContent = total + ' FCFA';

    //messasge du panier vide
    if (panier.length === 0) {
        zoneProduits.innerHTML = '<p>Votre panier est vide.</p>';
    }

    //nombre total d'articles dans le panier
    zoneNombre.textContent = panier.reduce((total, produit) => total + produit.quantite, 0);

    // Parcours des produits du panier
    panier.forEach(produit => {
        if (produit.quantite === undefined) {
            produit.quantite = 1;
        }

        // Création des éléments de la carte du produit
        const element = document.createElement('div');
        element.classList.add('cart-product');

        const title = document.createElement('h2');
        title.textContent = produit.name;

        const prix = document.createElement('p');
        prix.textContent = produit.price * produit.quantite + ' FCFA';

        const quantite = document.createElement('p');
        quantite.textContent = 'Quantité : ' + produit.quantite;

        const supprimer = document.createElement('button');
        supprimer.textContent = 'Supprimer';

        const plusProduit = document.createElement('button');
        plusProduit.textContent = '+';

        const moinsProduit = document.createElement('button');
        moinsProduit.textContent = '-';

        const boutonVider = document.querySelector('#clear-cart');
        boutonVider.addEventListener('click', () => {
            localStorage.removeItem('panier');
            panier = [];
            afficherPanier();
        });

        //confirmation de la suppression du panier
        boutonVider.addEventListener('click', () => {
            if (confirm('Êtes-vous sûr de vouloir vider le panier ?')) {
                localStorage.removeItem('panier');
                panier = [];
                alert('Le panier a été vidé.');
                afficherPanier();
            }
        });
        element.appendChild(title);
        element.appendChild(prix);
        element.appendChild(quantite);
        element.appendChild(supprimer);
        element.appendChild(plusProduit);
        element.appendChild(moinsProduit);
        zoneProduits.appendChild(element);

        // Augmentation de la quantité
        plusProduit.addEventListener('click', () => {
            produit.quantite++;
            localStorage.setItem('panier', JSON.stringify(panier));
            afficherPanier();
        });

        // Diminution de la quantité
        moinsProduit.addEventListener('click', () => {
            if (produit.quantite > 1) {
                produit.quantite--;
            } else {
                panier = panier.filter(item => item.id !== produit.id);
            }
            localStorage.setItem('panier', JSON.stringify(panier));
            afficherPanier();
        });

        // Suppression d'un article
        supprimer.addEventListener('click', () => {
            panier = panier.filter(item => item.id !== produit.id);
            localStorage.setItem('panier', JSON.stringify(panier));
            afficherPanier();
        });

    });
}

afficherPanier();