# Koyla

## Local development

Run `npm install` once, then `npm run dev`. Open the URL Vite prints.
This compiles React and TypeScript and updates the page as you edit.

## VS Code Go Live

Run `npm run build`, then click **Go Live** with `C:\Koyla` open as the
workspace folder. Workspace settings point Live Server at `dist`.
After source changes, run `npm run build` again to refresh that preview.
Alternatively, right-click `dist/index.html` and choose **Open with Live Server**.
The source `index.html` needs Vite and cannot run directly on a static server.

## GitHub Pages

Push this project to the repository's `main` branch. In the repository settings,
choose **Pages → Build and deployment → Source → GitHub Actions**.
The included workflow builds and deploys `dist` on each push to `main`.
If your default branch has another name, update the workflow branch filter.

Relative asset and reel URLs support repository subfolders and custom domains.
Keep `public/reels` in the repository; both videos are copied into the build.
No deployment has been performed from this workspace.
