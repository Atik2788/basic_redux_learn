// currying function
const totalPrice = (discount) => (amount) => amount - amount*discount;
const withDiscount = totalPrice(0.3)

// console.log(withDiscount(100));
// console.log(withDiscount(200));



