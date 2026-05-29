'use strict';

function compose2(f, g) {
    return x => g(f(x));
}

function compose3(f, g, h) {
    return x => h(g(f(x)));
}

function next(f) {
    return x => f(f(x));
}

function pipe(a, b) {
    return x => b(a(x));
}

function sequence(...fns) {
    return x => fns.reduce((v, f) => f(v), x);
}

// приклад
const plus1 = x => x + 1;
const times2 = x => x * 2;

console.log(compose2(plus1, times2)(3)); 
console.log(compose3(plus1, times2, plus1)(2));
console.log(next(plus1)(4));
console.log(pipe(times2, plus1)(5));
console.log(sequence(plus1, plus1, times2)(1));