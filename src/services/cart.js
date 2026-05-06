async function addItem(user_cart, item){
    user_cart.push(item)
    console.log(`✅ ${item.name} adicionado ao carrinho!`)
}

async function displayCart(user_cart){
    console.log("\nItens no carrinho\n")
    user_cart.forEach((item, id) => {
        console.log(`${id + 1}- ${item.name}: ${item.price} |Quantidade: ${item.quant} |Subtotal: ${item.sub_total()}`)
    });
}

async function removeItem(user_cart, item){
    const id_found = user_cart.findIndex((product) => product.name === item.name)

    if(id_found == -1){
        console.log("❌ Item não encontrado!")
        return
    }

    
    if(user_cart[id_found].quant > 1){
        user_cart[id_found].quant -= 1
        console.log(`\n➖ Uma unidade do(a) ${user_cart[id_found].name} foi removida`)
        return
    }

       await deleteItem(user_cart, user_cart[id_found].name)
          
}

async function deleteItem(user_cart, name){
    const id = user_cart.findIndex((item) => item.name === name)

    if(id !== -1){
        const removedItem = user_cart[id]
        user_cart.splice(id, 1)
        console.log(`\n🗑️  ${removedItem.name} foi removido completamente do carrinho`)
    }
    else{
         console.log("❌ Item não foi encontrado!")
    }
}

async function totalItem(user_cart){
   console.log("\nO preço total do seu carrinho:") 
   const result = user_cart.reduce((total, item) => total + item.sub_total(), 0)
   console.log(result)
}

export{
    addItem,
    deleteItem,
    removeItem,
    totalItem,
    displayCart
}