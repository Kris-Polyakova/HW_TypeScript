import Buyable from '../domain/Buyable';

export default class Cart {
    private _items: Buyable[] = [];

    add(item: Buyable): void {
        this._items.push(item);
    }

    get items(): Buyable[] {
        return [...this._items]; 
    }

    totalPrice(){
        return this._items.reduce((sum, item) => sum + item.price, 0);
    }

    discountPrice(discount: number){
        if (discount < 0 || discount > 100) {
            throw new Error('Discount must be between 0 and 100');
        } else {
            const total = this.totalPrice();
            return total - ((total / 100) * discount);
        }
    }

    deleteItem(id: number){
        const index = this._items.findIndex(item => item.id === id);
        if (index !== -1) {
            this._items.splice(index, 1);
        }
    }
}