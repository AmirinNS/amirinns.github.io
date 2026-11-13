# Mohamad Khairulamirin's portfolio

A static, one-page portfolio for a Python web developer working in fintech, e-learning and AI agent tooling. Built with HTML, Bootstrap 5.3.9 and custom CSS. The theme follows the system setting, with a toggle to override it. A small vanilla script adds the toggle, the active nav link, copy email and scroll fade-ins. The page works without it. There is no build step.

## Run locally

From the repository root, run:

```sh
python3 -m http.server 5090
```

Open `http://localhost:5090` in a browser. Stop the server with Ctrl+C.

## Check

Requires Bash, Python 3 and an HTML5-capable HTML Tidy on `PATH`.

```sh
bash scripts/check.sh
```

The script checks HTML with Tidy, local file and anchor targets, and banned strings in public site text.

Browser review covers 375 px and 1440 px layouts, light and dark mode, keyboard navigation, the CV download, and Lighthouse accessibility and SEO. The design direction and tokens are in `DESIGN.md`.

Employer products are described in words only. Public assets must never include employer code, internal URLs, private data or a phone number.
