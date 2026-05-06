async function createItem(name, price, quant){
    return {
        name,
        price,
        quant,
        sub_total() {
            return this.price * this.quant
        }
    }
}

export default createItem