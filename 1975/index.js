/**
 Maximum Matrix Sum

 You are given an n x n integer matrix. You can do the following operation any number of times:

Choose any two adjacent elements of matrix and multiply each of them by -1.
Two elements are considered adjacent if and only if they share a border.

Your goal is to maximize the summation of the matrix's elements. Return the maximum sum of the matrix's elements using the operation mentioned above.
 */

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
