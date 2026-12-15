function price(quantity, cents) {
  return quantity * cents;
}
console.log(price("2", 125), price(undefined, 125));
