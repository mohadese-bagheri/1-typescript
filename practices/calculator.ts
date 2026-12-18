
let num1: number = 8;
let num2: number = 5;
let sum: number = (num1 + num2);
let sub: number = (num1 - num2);
let Multiplication: number = (num1 * num2);
let divition: number = (num1 / num1);
let power: number = (num1 ** num2);

if (Number.isInteger(num1) && Number.isInteger(num2)) {
    console.log(` sum:${sum} 
        sub:${sub}
        multi:${Multiplication}
        divition:${divition}
        power:${power}`);

} else {
    console.log(`please enter valid number`);

}