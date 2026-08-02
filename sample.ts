console.log("Hello, World!");

function divide(a: number, b: number): number {
    if (b === 0) {
        throw new Error("Division by zero is not allowed.");
    }
    return a / b;
}

console.log(divide(10, 2)); // Output: 5
console.log(divide(10, 0)); // This will throw an error
const result = divide(10, 2);
console.log(`The result of division is: ${result}`);