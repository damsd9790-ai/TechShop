let user_name = "Ghost"
const  pc_price = 240000
var brand = "HP"
let isAvailable = true
let stock = 50
const customer_money = 300000
let paiement_method = "mobile money"

console.log("User Name: " + user_name)
console.log("PC Price: " + pc_price)
console.log("Brand: " + brand)
console.log("Is Available: " + isAvailable)
console.log("Stock: " + stock)
console.log("Customer Money: " + customer_money)

if (isAvailable && stock > 0 && brand === "HP") {
    let total_price = pc_price * stock
    console.log("Total Price: " + total_price)
}

stock = stock - 1

// exercise 1

if (stock > 0) {
    console.log("Stock available: " + stock)
} else{
    console.log("Out of stock")
}

// exercice 2

if (pc_price > 400000) {
    console.log("le prix de ce pc est trop élévé")
}else if (pc_price < 200000) {
    console.log("le prix de ce pc est abordable")
}else{
    console.log("le prix de ce pc est correct")
}

//exercice 3

if (customer_money >= pc_price && isAvailable && stock > 0) {
    console.log("Customer can afford the PC")
} else {
    console.log("Customer cannot afford the PC")
}


//exercice 4

if (paiement_method === "mobile money" || paiement_method === "credit card") {
    console.log("Payment method is mobile money")
}


unit_price = 180000
quantity = 10
customer_money2 = 6000000
customer_quantity = 5

if (customer_quantity <= quantity && customer_money2 >= unit_price * customer_quantity) {
    console.log("Customer can buy the PC")
} else {
    console.log("Customer cannot buy the PC")
}

quantity = quantity - customer_quantity
console.log("Remaining quantity: " + quantity)