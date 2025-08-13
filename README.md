# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

## Interactive Guide Demo

Run locally:

```bash
npm install
npm run dev
```

Open the app (see Vite URL printed). To auto-launch the tour after onboarding, use:

```text
http://localhost:5173/?onboarded=1&tour=1
```

Controls:
- Help button: starts the tour manually
- Replay button: appears after completion; replays the tour
- Keyboard shortcuts: H to start, R to replay

Sequence covered:
1. Resume Manager (create profile; required for Auto Apply)
2. Auto Apply (set job search preferences)
3. Tailored Apply (customize resumes for up to 100 JDs)
4. Resume Builder
5. Cover Letters
6. Resume Score
7. Analytics
8. Settings
9. Billing

Branding and UX:
- High-contrast tooltips and highlight ring styled to brand colors
- Mobile-friendly tour with scroll locking and scroll-to-element

First-time logic:
- Tour runs once post-onboarding, tracked via localStorage; can be replayed any time

Tech:
- React (Hooks, functional components)
- Intro.js via intro.js-react
- Tailwind CSS for responsive layout and contrast

Integration notes:
- Steps target class names mapped to dashboard elements: `.resume-manager`, `.auto-apply`, `.tailored-apply`, `.resume-builder`, `.cover-letter`, `.resume-score`, `.analytics`, `.settings-link`, `.billing-link`
- Adjust copy/targets in `src/components/JobPlatformDemo.tsx`
