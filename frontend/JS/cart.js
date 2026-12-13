let panier = JSON.parse(localStorage.getItem('panier') ||'[]');

    const total = panier.reduce((somme, produit) => {
        return somme + produit.price;
    }, 0)


const zoneProduits = document.querySelector('#cart-items');
const zoneNombre = document.querySelector('#cart-count');
zoneNombre.textContent = panier.length;
const zoneTotal = document.querySelector('#cart-total')
zoneTotal.textContent = ( total + ' FCFA');

    zoneProduits.innerHTML = '';

function afficherPanier() {
panier.forEach(produit => {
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
    
    supprimer.addEventListener('click', () => {
        panier = panier.filter(item => item.id !== produit.id);
        localStorage.setItem('panier', JSON.stringify(panier));
        location.reload();
    });
});
}