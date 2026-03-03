// console.log(filterArray([1, 2, 3, 4, 5], 3)); // [4, 5]
// console.log(filterArray([1, 2, 3, 4, 5], 4)); // [5]
// console.log(filterArray([1, 2, 3, 4, 5], 5)); // []
// console.log(filterArray([12, 24, 8, 41, 76], 38)); // [41, 76]
// console.log(filterArray([12, 24, 8, 41, 76], 20)); // [24, 41, 76]

function calculateTotalPrice(order) {
  let number = 0;
  for (let i = 0; i < order.length; i += 1) {
    return (number += order[i]);
  }
}
console.log(calculateTotalPrice([12, 85, 37, 4]));

function getEvenNumbers(start, end) {
  let mas = [];
  for (let i = start; i < end; i += 1) {
    if (i % 2 === 0) {
      mas.push(i);
    }
  }
  return mas;
}
console.log(getEvenNumbers(3, 11));

const fruits = ['apple', 'banana', 'orange'];

if (fruits.includes('apple')) {
  console.log('The array has an element banana');
} else {
  console.log('Array does not contain banana element');
}

function checkStorage(storage, item) {
  const itemName = item.toLowerCase();
  if (storage.includes(itemName)) {
    return `${item} is available to order!`;
  } else {
    return `Sorry! We are out of stock!`;
  }
}
console.log(checkStorage(['apple', 'plum', 'pear'], 'plUm'));
