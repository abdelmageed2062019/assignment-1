# Checkbox Selection App

A simple web app that lets you choose between selecting **All Pages** or individual pages (`Page 1` – `Page 4`). The interface includes a custom-styled checkbox group plus a `Done` action button. Selecting options updates the summary state live via vanilla JavaScript.

## Project Structure

- `index.html` – static HTML markup for the checkbox UI.
- `styles.css` – layout and component styling (custom checkbox, button, container, etc.).
- `script.js` – interaction logic for checkboxes (all-pages toggle, summary updates, done-button state).

## Getting Started

1. Clone or download the repository.
2. Open `index.html` in your browser. No build tooling is required.

## Development Notes

- Built with plain HTML, CSS, and JavaScript—no external dependencies.
- Custom checkbox behavior uses pure CSS; JS manages selection state, “all pages” syncing, and the `Done` action feedback.

## Deployment (GitHub Pages)

1. Push the repository to GitHub.
2. In the GitHub repository, go to **Settings → Pages**.
3. Under **Source**, choose `main` (or your default branch) and the root directory (`/`), then save.
4. GitHub Pages will provide a URL like `https://<username>.github.io/assignment-1/`.

## License

This project is released without an explicit license. You can add one if needed.

