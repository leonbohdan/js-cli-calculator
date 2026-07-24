const { calculator } = require('./calculator');

/**
 * No arguments. Use `process.argv` instead.
 * @returns {number}
 */
function CLICalculator() {
  /**
   * Remove code below.
   * It is just here to avoid `no-unused-var` ESLint error.
   * Work with command line arguments and return the result.
  */
  return calculator.add(1, 3);
}

module.exports = {
  CLICalculator,
};
