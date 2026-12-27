# Interest Rate Calculator

A standalone implementation of the IBM Intermediate Web Development final-project rubric. The original starter files were not accessible, so this project was built independently from the supplied assessment criteria. It uses **simple interest** and supports both interest/repayment amounts and a reverse annual rate calculation.

## Run the source
Install Node.js (20 or newer recommended), then:

```sh
npm ci
```

Open `src/index.html` in a modern browser. Enter principal, annual rate and duration in years; for example, 10000, 5 and 2 should produce 1000.00 interest and 11000.00 total. Switch the calculation selector to solve for an annual rate from total repayment.

## Tests and production build

```sh
npx jasmine
npx webpack
```

The two Jasmine specs cover the calculation using numbers and numeric strings, reverse rate calculations and invalid inputs. The generated `dist` folder contains `index.html`, `main.js`, `style.css` and `favicon.ico`. Open `dist/index.html` to use the bundled application.

## Assignment submission

1. Rename your existing GitHub repository to exactly `intermediate_webdev_finalproject` (or create a new public repository with that name) and upload the contents of the extracted project folder (not the ZIP itself and not node_modules). Make it readable by your course evaluator.
2. Question 1: Open the `src/index.html` in GitHub and copy its file URL.
3. Question 2: Open the `src/script.js` in GitHub and copy its file URL.
4. Questions 3–5: Use the corresponding command logs in the `evidence` folder if they are present and valid. Run the commands yourself to reproduce them if required by the course.

To reproduce the initial no-spec run after cloning, temporarily move `spec/calculator.spec.js` outside the spec directory, run `npx jasmine` and restore the file. A no-spec run is expected to report an incomplete status rather than a successful test suite. Then rerun `npx jasmine` and `npx webpack`.

Do not submit placeholder links or invented logs. The exact starter code and original test cases were unavailable; verify this standalone implementation against the detailed lab before submitting.
