function singleDigit(number) {
    const prompt = require("prompt-sync")();
    let input = prompt("Enter a number: ");
    let result = Number(input);
    for (; result >= 10;) {
        let  sum = 0;
        let text = String(result);
        for (let num = 0; num < text.length; num++) {
            sum = sum + Number(text[num]);
        }
        result = sum;
    }
    return result;
}
console.log(singleDigit());
