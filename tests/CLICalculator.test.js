describe('CLICalculator', () => {
  let CLICalculator;
  let originalArgv;

  before(() => {
    originalArgv = process.argv;

    CLICalculator = require('../src/CLICalculator').CLICalculator;
  });

  afterEach(() => {
    process.argv = originalArgv;
  });

  it('should add numbers', () => {
    process.argv = ['node', 'main.js', 'add', '5', '7'];

    const result = CLICalculator();

    expect(result)
      .toBe(12);
  });

  it('should subtract numbers', () => {
    process.argv = ['node', 'main.js', 'subtract', '100', '41'];

    const result = CLICalculator();

    expect(result)
      .toBe(59);
  });

  it('should multiply numbers', () => {
    process.argv = ['node', 'main.js', 'multiply', '-10', '12'];

    const result = CLICalculator();

    expect(result)
      .toBe(-120);
  });

  it('should divide numbers', () => {
    process.argv = ['node', 'main.js', 'divide', '42', '6'];

    const result = CLICalculator();

    expect(result)
      .toBe(7);
  });

  it('should throw `Script accepts 3 arguments` error', () => {
    process.argv = ['node', 'main.js', 'add'];

    try {
      CLICalculator();

      throw new Error('CLICalculator should fail with an error in this test.');
    } catch (error) {
      expect(error.message)
        .toBe('Script accepts 3 arguments');
    }
  });

  it('should throw `Operation is not supported` error', () => {
    process.argv = ['node', 'main.js', 'mod', '4', '4'];

    try {
      CLICalculator();

      throw new Error('CLICalculator should fail with an error in this test.');
    } catch (error) {
      expect(error.message)
        .toBe('Operation is not supported');
    }
  });

  it('should throw `Both operands should be numbers` error', () => {
    process.argv = ['node', 'main.js', 'add', '5', 'hello!'];

    try {
      CLICalculator();

      throw new Error('CLICalculator should fail with an error in this test.');
    } catch (error) {
      expect(error.message)
        .toBe('Both operands should be numbers');
    }
  });
});
