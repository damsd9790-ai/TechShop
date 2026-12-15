const container = document.querySelector('#products-container');

console.log(container);

console.log('Nombre de produits : ' + produits.length);
console.log('Nom du premier produit : ' + produits[0].name);

//création d'une table vide
const panier = JSON.parse(localStorage.getItem('panier') ||'[]');

produits.forEach(produit => {
const items = document.createElement('div');
items.classList.add('product-card');
const titre = document.createElement('h2');
titre.textContent = produit.name;
const prix = document.createElement('p');
prix.textContent = produit.price + ' FCFA';
const buttonPanier = document.createElement('button');
buttonPanier.classList.add('add-to-cart')
buttonPanier.textContent = ('ajouter au panier')
items.appendChild(titre);
items.appendChild(prix);
items.appendChild(buttonPanier);
container.appendChild(items);

buttonPanier.addEventListener('click',() => {
    console.log(produit.name +' ajouté au panier');
    const produitExistant = panier.find(item => item.id === produit.id);

if(produitExistant){
    produitExistant.quantite ++;
} else {
    panier.push({...produit, quantite: 1});
}

    localStorage.setItem('panier', JSON.stringify(panier));

    console.log('Nombre de produits dans le panier : ' + panier.length);
    console.log(panier);

    const total = panier.reduce((somme, produit) => {
        return somme + produit.price * produit.quantite;
    }, 0)
        console.log('ça vous fera un total de ' + total + ' FCFA');
});

});


