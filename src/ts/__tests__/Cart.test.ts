import Book from '../domain/Book';
import Movie from '../domain/Movie';
import MusicAlbum from '../domain/MusicAlbum';
import Cart from '../service/Cart';

test('new card should be empty', () => {
  const cart = new Cart();

  expect(cart.items.length).toBe(0);
});

test('add item', () => {
  const cart = new Cart();
  cart.add(new Book(1001, 'War and Piece', 'Leo Tolstoy', 2000, 1225));

  expect(cart.items.length).toBe(1);
});

test('totalPrice', () => {
  const cart = new Cart();
  cart.add(new Book(1001, 'War and Piece', 'Leo Tolstoy', 2000, 1225));
  cart.add(new MusicAlbum(1008, 'Meteora', 'Linkin Park', 900));

  expect(cart.totalPrice()).toBe(2900);
});

test('discountPrice', () => {
  const cart = new Cart();
  cart.add(new Book(1001, 'War and Piece', 'Leo Tolstoy', 2000, 1225));
  cart.add(new MusicAlbum(1008, 'Meteora', 'Linkin Park', 900));

  expect(cart.discountPrice(30)).toBe(2030);
});

test('discountPrice expext Error', () => {
  const cart = new Cart();
  const expectedError = 'Discount must be between 0 and 100'
  cart.add(new Book(1001, 'War and Piece', 'Leo Tolstoy', 2000, 1225));
  cart.add(new MusicAlbum(1008, 'Meteora', 'Linkin Park', 900));

  expect(() => {
    cart.discountPrice(300)
  }).toThrow(expectedError);
});

test('delete item', () => {
  const cart = new Cart();
  cart.add(new Book(1001, 'War and Piece', 'Leo Tolstoy', 2000, 1225));
  cart.add(
    new Movie(
      1111, 
      'The Lord of the Rings: The Fellowship of the Ring', 
      1200, 
      2001, 
      'New Zealand', 
      'Power can be held in the smallest of things...', 
      ['fantasy', 'adventures', 'drama', 'action movie'], 
      2.58
    ));
  cart.deleteItem(1001);
  expect(cart.items.length).toBe(1);
});

test('deleting a non-existent item', () => {
  const cart = new Cart();
  cart.add(new Book(1001, 'War and Piece', 'Leo Tolstoy', 2000, 1225));
  cart.add(
    new Movie(
      1111, 
      'The Lord of the Rings: The Fellowship of the Ring', 
      1200, 
      2001, 
      'New Zealand', 
      'Power can be held in the smallest of things...', 
      ['fantasy', 'adventures', 'drama', 'action movie'], 
      2.58
    ));
  cart.deleteItem(1002);
  expect(cart.items.length).toBe(2);
});