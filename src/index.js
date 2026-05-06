import createItem from "./services/itens.js"
import * as cartServices from "./services/cart.js"

const car = []

console.log("BEM VINDO AO SEU MARKTPLACE FAVORITO!\n")

// Criando itens
const item_1 = await createItem("Celular", 1300, 1)
const item_2 = await createItem("Mouse", 70.99, 2)
const item_3 = await createItem("Teclado", 39.90, 4)

// Adiconando itens ao carrinho
await cartServices.addItem(car, item_1)
await cartServices.addItem(car, item_2)
await cartServices.addItem(car, item_3)

// Mostrando itens no carrinho
await cartServices.displayCart(car)

// Removendo itens do carrinho
await cartServices.removeItem(car,item_3)
await cartServices.removeItem(car,item_3)
await cartServices.removeItem(car,item_3)

// Deletando item do carrinho
await cartServices.deleteItem(car, item_2.name)

// Atualizando itens no carrinho
await cartServices.displayCart(car)

// Calculando o preço total do carrinho
await cartServices.totalItem(car)