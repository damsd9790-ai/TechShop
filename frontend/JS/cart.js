// déclaration du tableau des prduits du panier
let panier = JSON.parse(localStorage.getItem('panier') ||'[]');


//fonction d'affichage des produits du panier

function afficherPanier() {
    //vidange l'ancien tableau
zoneProduits.innerHTML = '';

//ciblage des zones des produits du panier
const zoneProduits = document.querySelector('#cart-items');
const zoneNombre = document.querySelector('#cart-count');
zoneNombre.textContent = panier.length;
const zoneTotal = document.querySelector('#cart-total')
zoneTotal.textContent = ( total + ' FCFA');

//fonction de parcourds de la table prduits
panier.forEach(produit => {

    //création des cartes des produits du panier
    const element = document.createElement('div');
    element.classList.add('cart-product');
    const title = document.createElement('h2');
    title.textContent = (produit.name);
    const prix = document.createElement('p');
    prix.textContent = (produit.price + ' FCFA');
    const supprimer = document.createElement('button');
    supprimer.textContent = 'Supprimer';
    
    element.appendChild(title);
    element.appendChild(prix);
    element.appendChild(supprimer)
    zoneProduits.appendChild(element);
    
    //calcul du total des articles ajooutés au panier
    const total = panier.reduce((somme, produit) => {
    return somme + produit.price;
    }, 0)

    //fonction de suppression d'un article
    supprimer.addEventListener('click', () => {
        panier = panier.filter(item => item.id !== produit.id);
        localStorage.setItem('panier', JSON.stringify(panier));
    });
});
afficherPanier();
}

afficherPanier();