# Contributing to CODE CLUTCH

## Report a problem with a paper

Open a [GitHub issue](https://github.com/ArpitMaurya0CODE/CODE-CLUTCH/issues/new) with the semester, subject, paper code if known, exam year, current destination and expected destination. Prefer a stable university source. For a correction to an answer, include the question number and explain the reasoning.

Only submit material you have permission to share. Remove names, roll numbers and personal information from examples. Do not upload restricted PDFs or payment records.

## Send a change

1. Fork the project, clone your fork and create a branch with `git switch -c fix/semester-link`.
2. Follow the [local setup](README.md#run-locally). Keep one issue per change and preserve the existing HTML, CSS and JavaScript structure.
3. Check the affected section at phone and desktop widths. Include the steps and results in your pull request.
4. Stage only the intended files. Run `git diff --cached --check` and review `git diff --cached` before committing.
5. Push your branch and open a pull request against `main`. Include the affected semester or page, a short explanation and screenshots for layout changes.

## Checks before review

- Confirm the page loads, navigation opens and closes, and FAQ choices display the expected answers.
- For resource changes, check the semester, subject and year against the destination. Identify placeholders explicitly.
- Try keyboard navigation and check that long headings fit at 390 px and 1366 px.
- With Node.js installed, run `node --check main.js` to check syntax.
- Cancel any live checkout prompt. Payment changes require an isolated Test Mode configuration with no real transactions.

Never commit credentials, personal contact details, private links or local environment files. If you encounter sensitive information, notify the maintainer privately and omit the value from public issues and screenshots.
