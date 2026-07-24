# CLI Calculator

This task supposed to help you learn how to work with command line arguments (`process.argv`) in Node.js.

## Requirements

You should work with `src/CLICalculator.js` file.
Script will be used in the next way `node src/CLICalculator.js divide 10 2`.
Script will receive 3 arguments (except of two defaults):
1. Command name (add, subtract, multiply, divide)
2. x (number) - the first operand
3. y (number) - the second operand

Calculator is already implemented and imported.
- Get input arguments.
- Use correct method based on command.
- Pass params from arguments to the method.
- Pay attention to data types. CLI arguments are always strings.
- Return result from the function.
- Throw `Script accepts 3 arguments` error, if received less arguments.
- Throw `Operation is not supported` error, if command is not from listed above.
- Throw `Both operands should be numbers`, if one of them is not a valid number.

## Local playground
> It's completely optional. You can just solve the task (make tests green) and move to the next task/topic.

You can download this project (as zip). Run `npm i`, edit files in any IDE and run commands from `package.json` scripts.

Files
- `main.js`
- `package.json`
- `package-lock.json`
- `.editorconfig`
- `.eslintrc.js`
- `.mocharc.js`
- `mochaGlobalFixtures.js`
are readonly and you don't need them to solve the task. They are just for local (after download) work.
