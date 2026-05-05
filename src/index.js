import createItem from "./services/itens.js"

const car = []

console.log("Bem vindo ao seu marktplace favorito!")

const item_1 = await createItem("Celular", 1300, 1)
const item_2 = await createItem("Mouse", 70.99, 2)

console.log(item_2.sub_total())