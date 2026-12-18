
let weight: number = 57;
let height: number = 160 / 100;

let BMI: number;
BMI = (weight / (height * height));

if (BMI < 18.5) {
    console.log(`your BMI is ${BMI} and you are thin..`);

} else if (18.5 <= BMI && BMI < 24.9) {
    console.log(`your BMI is ${BMI} and you are normal..`);
} else if (25 <= BMI && BMI < 29.9) {
    console.log(`your BMI is ${BMI} and you are owerweight..`);
} else if (BMI >= 30) {
    console.log(`your BMI is ${BMI} and you are fat..`);
}
