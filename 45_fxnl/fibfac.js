const fact = n => {
    if (n <= 1) {
    return 1;
    }
    return n * fact(n-1);
};

const fib = n => {
    if (n <= 1) {return n;}
    return fib(n-1) + fib(n-2);
};

console.log(fact(0));
console.log(fact(2));
console.log(fact(5));
console.log(fact(14));
console.log(fact(196));
console.log(fib(0));
console.log(fib(2));
console.log(fib(5));
console.log(fib(14));
console.log(fib(196));