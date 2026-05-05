async function createItem(name, price, quant){
    return {
        name,
        price,
        quant,
        sub_total: () => price * quant,
    }
}

export default createItem