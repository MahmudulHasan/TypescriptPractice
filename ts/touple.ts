function divideNumbers(a: number, b: number): [number, number] {
    return [Math.floor(a / b), a % b];
}
console.log(divideNumbers(10, 3)); // Returns [3, 1]