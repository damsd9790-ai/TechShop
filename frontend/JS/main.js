
// 1. Sélection des éléments HTML
const container = document.querySelector('#products-container');
const searchInput = document.querySelector('#search-input');

// 2. Récupération du panier depuis LocalStorage
let panier = JSON.parse(localStorage.getItem('panier') || '[]');

// 3. Fonction pour afficher les produits
function afficherProduits(tableau) {
    // Vider le conteneur avant le nouvel affichage
    container.innerHTML = '';

    //fonction du compteur dynamique de la pge d'acceuil
    function actualiserCompteurPanier(){
        const cartCount = document.querySelector('#cart-count');
        const nombreArticles = panier.reduce((total, produit) =>{
            return total + produit.quantite;
        }, 0);
        cartCount.textContent = nombreArticles;
    }

    // Vérifier si aucun produit ne correspond
    if (tableau.length === 0) {
        container.innerHTML = '<p>Aucun produit trouvé.</p>';
        return;
    }

    // Parcourir les produits reçus
    tableau.forEach(produit => {
        const items = document.createElement('div');
        items.classList.add('product-card');

        const titre = document.createElement('h2');
        titre.textContent = produit.name;

        const prix = document.createElement('p');
        prix.textContent = produit.price + ' FCFA';

        const buttonPanier = document.createElement('button');
        buttonPanier.classList.add('add-to-cart');
        buttonPanier.textContent = 'Ajouter au panier';

        // Ajouter les éléments à la carte
        items.appendChild(titre);
        items.appendChild(prix);
        items.appendChild(buttonPanier);

        container.appendChild(items);

        // Gérer l'ajout au panier
        buttonPanier.addEventListener('click', () => {
            const produitExistant = panier.find(
                item => item.id === produit.id
            );
            if (produitExistant) {
                produitExistant.quantite++;
            } else {
                panier.push({
                    ...produit,
                    quantite: 1
                });
            }

            // Enregistrer le panier
            localStorage.setItem('panier', JSON.stringify(panier));
            actualiserCompteurPanier();
            console.log(produit.name + ' ajouté au panier');
            console.log(panier);
        });
    });
}
actualiserCompteurPanier();
// 4. Afficher tous les produits au chargement
afficherProduits(produits);
actualiserCompteurPanier();

// 5. Gérer la combinaison recherche + filtrage
searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = produits.filter(produit => {
        const matchesSearch = produit.name.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory ? produit.category === selectedCategory : true;
        return matchesSearch && matchesCategory;
    });

    afficherProduits(filteredProducts);
});

categoryFilter.addEventListener('change', () => {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = produits.filter(produit => {
        const matchesSearch = produit.name.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory ? produit.category === selectedCategory : true;
        return matchesSearch && matchesCategory;
    });

    afficherProduits(filteredProducts);
});
