// Edit this list to match what your store actually sells.
// "image" uses LoremFlickr (real Flickr photography, free to use for
// prototyping) with a "lock" number so the same photo always comes back.
// Swap these for your own product photos before going live — see the
// README for how to point this at local images instead.

const img = (keywords, lock) => `https://loremflickr.com/500/500/${keywords}?lock=${lock}`

const products = [
  { id: 1, name: 'Tomato', category: 'vegetable', price: 30, unit: 'kg', image: img('tomato,vegetable', 101) },
  { id: 2, name: 'Spinach', category: 'leafy', price: 20, unit: 'bunch', image: img('spinach,leafy', 102) },
  { id: 3, name: 'Carrot', category: 'vegetable', price: 40, unit: 'kg', image: img('carrot,vegetable', 103) },
  { id: 4, name: 'Potato', category: 'vegetable', price: 25, unit: 'kg', image: img('potato,vegetable', 104) },
  { id: 5, name: 'Onion', category: 'vegetable', price: 35, unit: 'kg', image: img('onion,vegetable', 105) },
  { id: 6, name: 'Banana', category: 'fruit', price: 50, unit: 'dozen', image: img('banana,fruit', 106) },
  { id: 7, name: 'Apple', category: 'fruit', price: 120, unit: 'kg', image: img('apple,fruit', 107) },
  { id: 8, name: 'Mango', category: 'fruit', price: 90, unit: 'kg', image: img('mango,fruit', 108) },
  { id: 9, name: 'Cucumber', category: 'vegetable', price: 22, unit: 'kg', image: img('cucumber,vegetable', 109) },
  { id: 10, name: 'Capsicum', category: 'vegetable', price: 45, unit: 'kg', image: img('capsicum,pepper', 110) },
  { id: 11, name: 'Orange', category: 'fruit', price: 70, unit: 'kg', image: img('orange,citrus', 111) },
  { id: 12, name: 'Cauliflower', category: 'vegetable', price: 30, unit: 'piece', image: img('cauliflower,vegetable', 112) },
  { id: 13, name: 'Coriander', category: 'leafy', price: 10, unit: 'bunch', image: img('coriander,herb', 113) },
  { id: 14, name: 'Watermelon', category: 'fruit', price: 35, unit: 'piece', image: img('watermelon,fruit', 114) },
]

export const categories = [
  { id: 'all', label: 'All items' },
  { id: 'vegetable', label: 'Vegetables' },
  { id: 'fruit', label: 'Fruits' },
  { id: 'leafy', label: 'Leafy & herbs' },
]

export default products
