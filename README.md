# CODE CLUTCH

A collection of previous-year exam papers and solution links for BCA students at Chaudhary Charan Singh University (CCSU). Students can start with their semester, look for a subject and compare their answers with the available solutions.

<img src="images/pyq.png" alt="Illustration from the exam paper section" width="270">

## Find study material

1. Open **Question Paper** and locate **PYQS & ANS**.
2. Choose a semester. The page lists semesters 1–6. Some entries are still placeholders.
3. Check the subject and year before using an external resource. Report a missing or incorrect paper with its semester, subject and year.

The site also includes a menu of frequently asked questions. Resource availability varies by semester. The current interface can display a ₹10 Razorpay checkout prompt after the free preview allowance.

## Run locally

Install Git and Python 3. The site uses HTML, CSS and JavaScript without a build step.

```sh
git clone https://github.com/ArpitMaurya0CODE/CODE-CLUTCH.git
cd CODE-CLUTCH
python -m http.server 8000 --bind 127.0.0.1
```

On Windows, use `py -3` instead of `python` if needed. Open [the local homepage](http://127.0.0.1:8000/) and stop the server with Ctrl+C.

The browser loads Font Awesome and Razorpay from external providers. Icons and checkout may be unavailable offline. **The checked-in checkout configuration uses live mode.** Cancel any payment prompt during local testing. No payment is required to run the site.

## Project structure

| File | What to edit |
| --- | --- |
| [index.html](index.html) | Semester cards, paper links, page sections and contact details |
| [response.css](response.css) | Layout, typography and responsive styles |
| [main.js](main.js) | Navigation, semester interactions, checkout and FAQ responses |
| [images/](images/) | Illustrations and icons |

## Payment integration

The browser uses a Razorpay Key ID. Keep the Key Secret on a server. The current checkout flow records access in browser storage. This repository contains no server-side payment verification. Before relying on payment status for access, implement and test [Razorpay's server-side order and verification steps](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/) in Test Mode.

## Roadmap

- [ ] **Paper coverage** — check each semester card and mark unavailable papers clearly.
- [ ] **Revision tools** — filter papers by subject and exam year.
- [ ] **Accessibility** — test keyboard navigation, mobile menus and focus after closing dialogs.
- [ ] **Checkout** — clarify free and paid access before checkout and verify payment status server-side.

## Contribute

Start with the [contribution guide](CONTRIBUTING.md). A correction to one paper link is a useful first contribution.

The [MIT licence](LICENSE) applies to original software and documentation. Linked exam papers, third-party solutions, logos and external assets remain subject to their respective owners’ terms.
