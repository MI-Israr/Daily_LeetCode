
var maxMatrixSum = function (matrix) {
    let sum = 0;
    let minAbs = Infinity;
    let negCount = 0;

    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
            const val = matrix[i][j];
            sum += Math.abs(val);
            minAbs = Math.min(minAbs, Math.abs(val));
            if (val < 0) negCount++;
        }
    }

    return negCount % 2 === 0 ? sum : sum - 2 * minAbs;
};