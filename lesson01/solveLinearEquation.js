const solveLinearEquation = (a, b) => {
    if (a === 0) {
        if (b === 0) {
            return "Infinite solutions";
        } else {
            return "No solution";
        }
    }else{
        let x = -b / a;
        return [x.toFixed(2)]; // Return the solution rounded to 2 decimal places
    }
};
module.exports = solveLinearEquation;