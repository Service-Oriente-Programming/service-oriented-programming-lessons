const solveQuadraticEquation = require('./solveQuadraticEquation');
const solveLinearEquation = require('./solveLinearEquation');

const a = 1, b = -5, c = 6;
solveQuadraticEquation(a, b, c)
    .then(solution => console.log("The solution of the quadratic equation is:", solution))
    .catch(error => console.log("Error:", error));

const d = 2, e = 3;
solveLinearEquation(d, e)
    .then(solution => console.log("The solution of the linear equation is:", solution))
    .catch(error => console.log("Error:", error));
