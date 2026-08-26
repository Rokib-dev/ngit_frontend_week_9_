# NGIT Frontend Week 9 — Calculator

## What is the DOM?

The DOM (Document Object Model) is basically how the browser turns an HTML
file into something JavaScript can actually see and control. When the browser
loads `index.html`, it doesn't just display the text on the page — it builds
a tree-like structure in memory where every tag (`<div>`, `<button>`, `<h2>`,
etc.) becomes an object, called a **node**, connected to its parent and
children elements.

Think of it like a family tree, but for your webpage. `<body>` is the parent
of everything on the page, `<main>` is inside `<body>`, `<section>` is inside
`<main>`, and so on down to the individual buttons.

JavaScript doesn't talk to the HTML file directly — it talks to this DOM tree.
That's what makes methods like `document.getElementById()` or
`document.querySelectorAll()` possible: they're really just asking the browser
"find me the node(s) in this tree that match."

In this project specifically, the DOM is what lets `script.js`:
- Read what number/operator button was clicked (`btn.dataset.number`)
- Update the calculator's display text after every click
  (`displayEl.textContent = currentValue`)
- Add or remove CSS classes dynamically, like the `.error` class that turns
  the display red when someone divides by zero

Without the DOM, HTML would just be static text on a page — the DOM is the
bridge that lets JavaScript reach in and change things live, without needing
to reload the page.

## Project Structure

```
ngit_frontend_week_9/
├── index.html   → calculator layout (display + keypad)
├── style.css    → styling and layout of the calculator
├── script.js    → math logic and button event handling
└── README.md    → this file
```

## Features

- Basic operations: addition, subtraction, multiplication, division
- Division by zero shows a clear error message instead of `Infinity`
- Clear (`AC`), backspace (`DEL`), and percent (`%`) functions
- Keyboard support (number keys, operators, Enter, Backspace, Escape)
