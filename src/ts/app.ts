import Cart from './service/Cart';
import Book from './domain/Book';
import MusicAlbum from './domain/MusicAlbum';
import Movie from './domain/Movie';

const cart = new Cart();
console.log(cart.items);

cart.add(new Book(1001, 'War and Piece', 'Leo Tolstoy', 2000, 1225));
cart.add(new MusicAlbum(1008, 'Meteora', 'Linkin Park', 900));
cart.add(
    new Movie(
        1111, 
        'The Lord of the Rings: The Fellowship of the Ring', 
        1200, 2001, 'New Zealand', 
        'Power can be held in the smallest of things...', 
        ['fantasy', 'adventures', 'drama', 'action movie'], 
        2.58));

console.log(cart.items);

cart.deleteItem(1008);
console.log(cart.items);
console.log(cart.totalPrice());
console.log(cart.discountPrice(40));