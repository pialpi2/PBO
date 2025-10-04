class FruitBasket {
    constructor() {
        this.fruits = [];
    }

    addItem(item) {
        this.fruits.push(item);
        console.log(`Kamu baru saja menambahkan ${item}`);
    }

    removeLastItem() {
        const remove = this.fruits.pop();
        console.log(`Kamu baru saja menghapus ${remove}`);
    }

    getinformation() {
        console.log(`List buah di keranjang ${this.fruits}`);
    }
}

const fruits = new FruitBasket();
fruits.addItem("jeruk");
fruits.addItem("apel");
fruits.addItem("semangka");
fruits.removeLastItem();
fruits.getinformation();