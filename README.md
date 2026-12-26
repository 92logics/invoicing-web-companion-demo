# Web Companion for Desktop Invoicing — concept demo by 92 Logics

**This is a concept demo built by 92 Logics. It shows how a modern version of this kind of screen could look. It is an independent concept: it is not affiliated with any existing product and does not use any other company's name, design, code or data.**

Live: https://92logics.github.io/invoicing-web-companion-demo/

## What it shows

- **Dashboard:** paid, due and overdue totals, a monthly invoiced-vs-paid chart, and a needs-attention list of overdue invoices and low stock.
- **Invoices list:** example invoices with status filter (paid, due, overdue).
- **Stock view:** items, quantities, reorder levels and a low-stock filter.
- **AI overdue-payment reminders (simulated):** editable reminder drafts with a friendly or firm tone depending on days overdue; nothing is sent.

## Concept, with example data

- All names, records and numbers are fictional and labelled **Example data** on the page.
- The "AI" panels are simple rule-based simulations that run in the browser. No AI service is called and nothing leaves the browser.
- Changes you make stay in the page only and reset on reload.
- Static HTML/CSS/vanilla JavaScript. No back end, no tracking.

## Suggested real stack

- **Front end:** ASP.NET Core with Blazor, or React.
- **Back end:** keep the existing SQL database and business logic; expose it through an ASP.NET Core API and move screens over in stages, so current accounts and links keep working.
- **AI features:** an optional service layer that drafts summaries or flags for a person to review before anything is sent or saved.

## Accessibility

Responsive layout for phones, tablets and desktops; labelled form fields; keyboard-operable tabs (arrow keys) and controls; visible focus styles; colour contrast chosen for WCAG AA.

## Contact

92 Logics
Qaiser Mehmood, CEO
Email: cowork@92logics.com
Phone: +92 330 6669292
Web: https://www.92logics.com

© 2026 92 Logics. MIT licence.
