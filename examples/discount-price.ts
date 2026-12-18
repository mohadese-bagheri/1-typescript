
let productPrice: number = 15000000;
let discount: number = 20;
let isdiscountable: boolean = true;
let finalPrice: number;

if (isdiscountable) {
    finalPrice = productPrice - (productPrice * discount) / 100;
} else {
    finalPrice = productPrice;
}

console.log(`final price for your product is ${finalPrice} toman`);

