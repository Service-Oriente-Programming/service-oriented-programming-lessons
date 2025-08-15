// Arrow function to solve quadratic equation
const solveQuadraticEquation = (a, b, c) => {
    if (a === 0) {
        // If a is 0, it's a linear equation
        return solveLinearEquation(b, c);
    }

    const discriminant = b * b - 4 * a * c;

    if (discriminant < 0) {
        return 'No real roots';
    } else if (discriminant === 0) {
        const root = -b / (2 * a);
        return [root.toFixed(2)]; // Return the single root rounded to 2 decimal places
    } else {
        const root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
        const root2 = (-b - Math.sqrt(discriminant)) / (2 * a);
        return [root1.toFixed(2), root2.toFixed(2)]; // Return both roots rounded to 2 decimal places 
    }
};

// Export the solveQuadraticEquation module
module.exports = solveQuadraticEquation;