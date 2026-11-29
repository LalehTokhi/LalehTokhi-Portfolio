# Laleh Tokhi — Digital Designer & Web Developer

A custom single-page portfolio presenting Laleh Tokhi’s creative practice, front-end learning, personal projects, education, and contact details. It uses a distinctive emerald, warm ivory, and soft lime visual identity with responsive layouts and Vanilla JavaScript interactions.

## Features

- Responsive sticky navigation with scroll-position correction and active section highlighting.
- Real portrait photo with a custom editorial crop and decorative frame.
- Complete light/dark themes, applied before the stylesheet paints and saved in local storage.
- A viewport-balanced first screen with a reduced, responsive portrait.
- Larger, readable skills organized into development and graphic design groups.
- Five custom CSS project previews, interactive category filters, and accessible project detail dialogs.
- Responsive skills and learning sections that preserve accurate education details.
- Contact form validation with a prefilled `mailto:` handoff; there is no server-side message delivery.
- Keyboard focus states, reduced-motion support, and progressive scroll reveals.
- Static files and relative paths for GitHub Pages deployment.

## Technologies

HTML5, CSS3 (Grid, Flexbox, custom properties, media queries), and Vanilla JavaScript. Google Fonts are an optional enhancement with system fallbacks.

## Project structure

```text
personal-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── script.js
│   └── theme-init.js
├── images/
│   └── profile.JPG
└── README.md
```

## Run locally

Open `index.html` in a modern browser. No build step, package installation, or development server is required.

## Portrait image

The provided portrait is `images/profile.JPG` (uppercase extension). The HTML path uses this exact spelling so it also works on case-sensitive GitHub Pages hosting. Replace the file only if you want to update your portrait; preserve the same filename or update the image path in `index.html`.

## Contact details

The contact email is `Lalehtokhi1266@gmail.com`. Update the contact link in `index.html` if this address changes. The form validates name, email, subject, and message, then opens the visitor’s email application with the text filled in. It does not submit to a server.

## Update project links

The current brief provides no project-specific repository or demo URLs, so the dialogs do not claim that the projects are live. Add real links only when available. The public profile links in the contact section are already set to the supplied GitHub, LinkedIn, and portfolio addresses.

## GitHub repository setup

1. Create a repository on GitHub.
2. In this folder, run `git init` if the project is not already a repository.
3. Stage and commit the files (`git add .` and `git commit -m "Build Laleh Tokhi portfolio"`).
4. Add the repository as `origin` and push the `main` branch.

## Publish with GitHub Pages

1. Push the project to GitHub.
2. Open the repository’s **Settings → Pages**.
3. Select **Deploy from a branch**, then choose `main` and `/ (root)`.
4. Save and use the published URL shown in Pages settings. Relative CSS, JavaScript, and image paths work from a project subpath.
