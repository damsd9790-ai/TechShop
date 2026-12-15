let produits = [
    {
        id : 1,
        name : "HP Pavilion",
        price : 240000,
        brand : "HP",
        stock : 50,
        category : "PC",
        quantité : 1
    },
    {
        id : 2,
        name : "Dell Inspiron",
        price : 200000,
        brand : "Dell",
        stock : 30,
        category : "PC",
        quantité : 1
    },
    {
        id : 3,
        name : "Lenovo ThinkPad",
        price : 220000,
        brand : "Lenovo",
        stock : 20,
        category : "PC",
        quantité : 1
    },
    {
        id : 4,
        name : "Asus ZenBook",
        price : 250000,
        brand : "Asus",
        stock : 10,
        category : "PC",
        quantité : 1
    },
    {
        id : 5,
        name : "Samsung Galaxy S21",
        price : 180000,
        brand : "Samsung",
        stock : 15,
        category : "Smartphone",
        quantité : 1
    },
    {
        id : 6,
        name : "Apple iPhone 13",
        price : 300000,
        brand : "Apple",
        stock : 5,
        category : "Smartphone",
        quantité : 1
    },
    {
        id : 7,
        name : "Xiaomi Mi 11",
        price : 150000,
        brand : "Xiaomi",
        stock : 25,
        category : "Smartphone",
        quantité : 1
    },
    {
        id : 8,
        name : "Sony WH-1000XM4",
        price : 120000,
        brand : "Sony",
        stock : 40,
        category : "Headphones",
        quantité : 1
    },
    {
        id : 9,
        name : "Bose QuietComfort 35 II",
        price : 130000,
        brand : "Bose",
        stock : 35,
        category : "Headphones",
        quantité : 1
    },
    {
        id : 10,
        name : "JBL Flip 5",
        price : 80000,
        brand : "JBL",
        stock : 60,
        category : "Speakers",
        quantité : 1
    }

]
produits.forEach(produit => {

        if(produit.stock < 10){
        console.log("Product Name: " + produit.name)
        console.log("Price: " + produit.price)
        console.log("Brand: " + produit.brand)
        console.log("Stock: " + produit.stock)
        console.log("Category: " + produit.category)
        console.log("-----------------------------")
        }
});
