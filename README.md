# MasterTheMath

A small, friendly calculator built for university students. Plain HTML, CSS and
JavaScript — no build step, no frameworks, no dependencies.

## Run it

Just open `index.html` in any modern browser. That's it.

If you want a local server (recommended so relative paths behave the same way
they will on GitHub Pages), you can use one of these one-liners:

```bash
# Python 3
python3 -m http.server 8000

# Node (if you have it)
npx serve .
```

Then visit <http://localhost:8000>.

## Host it on GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, pick the branch (usually `main`) and the root folder.
4. Save. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

## Features

- Basic arithmetic: `+`, `−`, `×`, `÷`
- Percent and sign toggle
- Backspace and clear-all
- Full keyboard support (digits, `.`, operators, `Enter`, `Backspace`, `Esc`, `%`)
- Calculation history (last 8 results)
- Light and dark mode (follows your system setting)

## Project layout

```
masterthemath-static/
├── index.html          # Markup and page structure
├── css/
│   ├── base.css        # Reset, fonts, color tokens, dark mode
│   ├── layout.css      # Page layout: header, grid, footer
│   └── calculator.css  # Calculator and history-card styles
└── js/
    ├── math.js         # Pure helpers: compute(), formatNumber()
    ├── history.js      # History list rendering
    ├── calculator.js   # Calculator state machine
    ├── keyboard.js     # Keyboard shortcuts
    └── app.js          # Entry point — wires everything together
```

Each file has a single, small responsibility so it stays easy to read and
modify.

## License

MIT — do whatever you like with it.
