const sum = (a, b) => a + b;
export default sum;
// или можно экспортировать напрямую:
// export default (a, b) => a + b;

const sum2 = (a, b) => a + b;
const multiply = (a, b) => a * b;
export { sum2, multiply };
