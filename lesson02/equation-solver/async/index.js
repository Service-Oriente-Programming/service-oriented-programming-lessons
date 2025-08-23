const solveQuadraticEquation = require('./solveQuadraticEquation');
const solveLinearEquation = require('./solveLinearEquation');

(async () => {
    try {
        const quadratic = await solveQuadraticEquation(1, -5, 6);
        console.log("The solution of the quadratic equation is:", quadratic);

        const linear = await solveLinearEquation(2, 3);
        console.log("The solution of the linear equation is:", linear);
    } catch (error) {
        console.log("Error:", error.message);
    }
})();
