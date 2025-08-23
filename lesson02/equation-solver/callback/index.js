const solveQuadraticEquation = require('./solveQuadraticEquation');
const solveLinearEquation = require('./solveLinearEquation');

solveLinearEquation(2, 3, (error, solution) => {
    if (error) console.log("Error:", error);
    else console.log("The solution of the linear equation is:", solution);
});

solveQuadraticEquation(1, -5, 6, (error, solution) => {
    if (error) console.log("Error:", error);
    else console.log("The solution of the quadratic equation is:", solution);
});
