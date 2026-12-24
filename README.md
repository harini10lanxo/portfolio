# Harini C — Portfolio

A responsive personal portfolio built with HTML5, CSS3, and vanilla JavaScript. No build step or frontend framework is required.

## Project structure

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── profile-placeholder.svg
│   └── projects/
│       └── blog-app.svg
├── assets/
│   └── README.txt
└── README.md
```

### What each file does

- `index.html` contains the accessible page structure, content, and relative asset links.
- `css/style.css` defines the color system, layout, responsive breakpoints, interactions, and reduced-motion behavior.
- `js/script.js` controls the mobile menu, reveal effects, active section navigation, typing effect, back-to-top visibility, and client-side form validation.
- `images/` contains replaceable SVG illustrations used as initial profile and project visuals.
- `assets/` is where to add your resume PDF.

## Personalize before publishing

1. The portfolio name is set to Harini C. Edit it in `index.html` if you want to change the displayed name.
2. Replace the sample email, phone number, LinkedIn, GitHub, and repository URLs in `index.html`.
3. Replace `images/profile-placeholder.svg` references with your own image path. Keep the image in `images/` and use a relative path.
4. Add your resume as `assets/resume.pdf`, then replace the disabled Download Resume button in `index.html` with a link to `assets/resume.pdf` and add the `download` attribute.
5. Add or edit project cards only for work you have actually completed. Use the existing `.project-card` markup as the template.
6. Connect the contact form to a form-handling service (for example, Formspree or a GitHub Pages-compatible form service) if you need delivery. Configure its endpoint, then use a normal form `action`/`method` or the service's documented integration. The current JavaScript validates fields locally and intentionally does not claim to send messages.
7. Review education dates and certification details for accuracy before publishing.

## Run locally in VS Code

1. Open this folder in VS Code.
2. Open `index.html` in a browser, or use the VS Code **Live Preview** / **Live Server** extension for a local preview with automatic refresh.
3. No package installation, backend, or build command is needed. The site uses relative paths, so it also works as a static GitHub Pages site.

## Publish with GitHub Pages

1. Sign in to GitHub and create a repository. For a personal site, GitHub's special repository name is `your-username.github.io`; for a project site, choose any repository name.
2. Upload the contents of this portfolio folder to the repository's root (so `index.html` is at the repository root). You can use GitHub's **Add file → Upload files** interface, or use Git:

   ```bash
   git init
   git add .
   git commit -m "Create portfolio website"
   git branch -M main
   git remote add origin https://github.com/your-username/your-repository.git
   git push -u origin main
   ```

3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
5. Wait for the Pages deployment to finish. The Pages settings page shows the published URL. A user site is normally `https://your-username.github.io/`; a project site is normally `https://your-username.github.io/repository-name/`.
6. Make updates locally, then upload changed files or run `git add .`, `git commit -m "Update portfolio"`, and `git push`. GitHub Pages republishes the new version automatically.

The site does not include any server-side processing. Do not put private information or credentials in the repository.
