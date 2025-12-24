import sum from './module1.mjs';

const result = sum(10, 2);
console.log(result); // 12

import { sum2, multiply } from './module1.mjs';
console.log(sum2(10, 2));
console.log(multiply(10, 2));

import { sum2 as add, multiply as mult } from './module1.mjs';
console.log(add(10, 2));
console.log(mult(10, 2));

import greet from './module3.mjs';
console.log(greet('Andrey'));
