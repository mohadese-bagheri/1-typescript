
let oloom: number = 18;
let math: number = 15;
let adabiat: number = 14;
let tarikh: number = 10;
let arabi: number = 16;
let joghrafia: number = 20;
let english: number = 14;

let average: number;
let isPass: boolean = true;
 average = (oloom + math + adabiat + tarikh + arabi + joghrafia + english) / 7;

if ( average>10 && isPass) {
   
    console.log(`your average is: ${average.toFixed(2)} nice ! you pass your level `);

} else {
    console.log(`oops! you fail ...`);

}

