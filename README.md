# Shubham Chavan — Developer Portfolio

A responsive dark-themed developer portfolio built with React and Vite.

## Tech Stack

- **React** (v19)
- **Vite** (v6)
- **CSS** (custom properties, responsive grid/flexbox)
- **Lucide React** (icons)

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```
   Open the local URL printed in the terminal (typically `http://localhost:5173`).

3. Build for production:
   ```bash
   npm run build
   ```

4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Deployment

The production build outputs static files to the `dist/` directory. You can deploy `dist/` to any static hosting provider such as:

- **Vercel**: Connect the repository and set the build command to `npm run build` and output directory to `dist`.
- **Netlify**: Connect the repository with build command `npm run build` and publish directory `dist`.
- **GitHub Pages**: Build with `npm run build` and publish the `dist/` folder.
