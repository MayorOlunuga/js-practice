const prices = [2500, 4000, 1500, 3000];

//Basics
console.log(prices[0]);
console.log(prices.length);
prices.push(5000);
console.log(prices);

//map: Transform every item, get a new array
const withTax = prices.map((price) => price * 1.05);
console.log(withTax);

//filter: keep onluy items that pass a test
const expensive = prices.filter((price) => price > 3000);
console.log(expensive);

//find: get the first item that matches
const firstBig = prices.find((price) => price > 3500);
console.log(firstBig);

//reduce: boil the arrays down to one value
const total = prices.reduce((sum, price) => sum + price, 0);
console.log(total);

// Arrays of objects (how real app data looks)
const products = [
  { name: "Sneakers", price: 15000, inStock: true },
  { name: "Cap", price: 3500, inStock: false },
  { name: "Hoodie", price: 12000, inStock: true },
];

const names = products.map((item) => item.name);
console.log(names);

const available = products.filter((item) => item.inStock);
console.log(available);

const hoodie = products.find((item) => item.name === "Hoodie");
console.log(hoodie.price);