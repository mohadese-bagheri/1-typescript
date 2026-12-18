
let temp: number = 9;
let isSunny: boolean = true;
let isRainy: boolean = true;

if (temp >= 30 && isSunny) {
    console.log(`weather is sunny and good for sunbathing...`);

} else if (temp < 30 && isRainy && temp > 10) {
    console.log(`weather is ranny and cold . be careful in driving!`);

} else {
    console.log(`stay at home please...`);

}