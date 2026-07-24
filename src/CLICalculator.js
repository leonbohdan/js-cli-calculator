const { calculator } = require('./calculator');

const calculatorAction = {
  add: (a, b) => calculator.add(a, b),
  subtract: (a, b) => calculator.subtract(a, b),
  multiply: (a, b) => calculator.multiply(a, b),
  divide: (a, b) => calculator.divide(a, b),
};

const commands = ['add', 'subtract', 'multiply', 'divide'];

function isValidNumber(value) {
  return (
    value !== null
    && value !== ''
    && !Array.isArray(value)
    && !Number.isNaN(Number(value))
  );
}

/**
 * No arguments. Use `process.argv` instead.
 * @returns {number}
 */
function CLICalculator() {
  const argv = process.argv.slice(2);
  const [command, x, y] = argv;

  if (argv.length < 3) {
    throw new Error('Script accepts 3 arguments');
  }

  if (!commands.includes(command)) {
    throw new Error('Operation is not supported');
  }

  if (!isValidNumber(x) || !isValidNumber(y)) {
    throw new Error('Both operands should be numbers');
  }

  return calculatorAction[command](+x, +y);
}

module.exports = {
  CLICalculator,
};
