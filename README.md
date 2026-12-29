# Nexora — Web3 Development Studio

A fictional Web3 agency website using HTML, vanilla CSS, JavaScript, React, React Router and Vite. This repository is shared by two contributors. The contact form is a frontend demo; no blockchain, backend, payment or email service is connected.

## Run locally

Open the repository folder in VS Code. Run:

```bash
npm install
npm run dev
```

Open the localhost URL printed in the terminal (usually http://localhost:5173).

Build and preview:

```bash
npm run build
npm run preview
```

A deployed static host must route unknown paths to index.html for React Router.

## File ownership (do not change another member's files without coordination)

| Member 1: Home & shared foundation | Member 2: Services |
| --- | --- |
| index.html, package.json, package-lock.json, vite.config.js, .gitignore, README.md | src/pages/Services.jsx |
| src/main.jsx, src/App.jsx | src/pages/Services.css |
| src/pages/Home.jsx, src/pages/Home.css | src/components/FAQ.jsx |
| src/assets/hero-art.png | src/data/faqs.js |
| src/components/Navbar.jsx, Footer.jsx, ServiceCard.jsx, CallToAction.jsx, ContactModal.jsx | src/utils/filterServices.js |
| src/styles/global.css, src/data/services.js | |

The base archive has one intentionally temporary file: src/pages/Services.jsx. It is reserved for Member 2 so the app works before the full services page is contributed. Member 1 must not edit this placeholder. Member 2 replaces it and adds the four other files.

Shared service data and shared components are committed by Member 1 only. If Member 2 wants a shared change, agree with Member 1 and make it in a separate coordinated commit. Do not recreate the project or install a different React router version; the repository already has the configuration.

## GitHub collaboration

### Member 1 — create the repository and push the foundation

1. Create a new, empty GitHub repository, e.g. nexora-web3. Do not initialize it with a README, .gitignore or license, because these already exist.
2. Invite Member 2 as a collaborator and ensure they accept.
3. Extract the Home/Base ZIP. Open the inner nexora-web3 folder (the folder with package.json) in VS Code.
4. In the terminal:

```bash
git init
git branch -M main
git add .
git commit -m "Build home page and shared project setup"
git remote add origin https://github.com/YOUR-USERNAME/nexora-web3.git
git push -u origin main
```

Replace YOUR-USERNAME and nexora-web3 with the actual URL from your repository. No need to upload node_modules or dist; .gitignore excludes them.

### Member 2 — clone and implement the services page

1. Clone the repository after Member 1 pushes:

```bash
git clone https://github.com/YOUR-USERNAME/nexora-web3.git
cd nexora-web3
git switch -c feature/services
```

2. Extract the Services overlay ZIP. Copy the extracted src folder's **contents** into the existing repo's src folder, merging matching directories. Replace the reserved src/pages/Services.jsx placeholder when prompted. Do not delete the existing src folder or copy the entire standalone overlay wrapper into the repo.

Only these five paths are added/updated:

```text
src/pages/Services.jsx
src/pages/Services.css
src/components/FAQ.jsx
src/data/faqs.js
src/utils/filterServices.js
```

3. Install dependencies and test both routes:

```bash
npm install
npm run dev
npm run build
```

Stop the dev server with Ctrl+C before running the build command in the same terminal, or use another terminal.
4. Stage only the service-owned files:

```bash
git status
git add src/pages/Services.jsx src/pages/Services.css src/components/FAQ.jsx src/data/faqs.js src/utils/filterServices.js
git diff --cached --name-only
git commit -m "Build responsive services page and interactions"
git push -u origin feature/services
```

5. Open a pull request on GitHub from feature/services into main. Member 1 reviews and merges it.

### Member 1 — get the complete combined project

```bash
git switch main
git pull --ff-only origin main
npm install
npm run build
npm run dev
```

Both contributors should pull main after the merge. If Member 1 continues editing while Member 2 works, use a separate feature/home branch and restrict edits to Member 1's files. Do not change Services.jsx or any Member 2-owned paths.

## Final combined folder structure

```text
nexora-web3/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── assets/
    │   └── hero-art.png
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── ServiceCard.jsx
    │   ├── CallToAction.jsx
    │   ├── FAQ.jsx
    │   └── ContactModal.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── Home.css
    │   ├── Services.jsx
    │   └── Services.css
    ├── data/
    │   ├── services.js
    │   └── faqs.js
    ├── utils/
    │   └── filterServices.js
    └── styles/
        └── global.css
```

The main route is / and the services route is /services. Shared navigation and the footer appear on both pages. The Services contribution adds filtering, the six detailed service cards, FAQ and process content. The completed project uses JSX and semantic HTML, CSS Grid/Flexbox/media queries, JavaScript functions/arrays/maps/filters, and React state/props/hooks.

## Final checks

- Verify both routes and navigation at desktop, tablet and mobile sizes.
- Check the mobile navigation menu and service filters.
- Open, close and submit the demo contact form.
- Expand and collapse FAQs.
- Verify the footer does not show the student-project tagline.
- Check that buttons and clickable service links no longer contain decorative arrow glyphs, and label/status dots are removed.
- Confirm git status is clean before submission.

