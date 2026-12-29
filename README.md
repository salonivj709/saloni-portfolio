# Saloni Vijay Vargiya — Portfolio

A responsive dark portfolio built with React, Vite, Tailwind CSS v4, Framer Motion and Lucide icons.

## 1. Requirements
- Node.js 20.19+ or 22.12+
- npm

## 2. Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## 3. Add your profile photo
Place your photo in the `public` folder and name it exactly:
`profile.jpg`

Recommended: portrait photo, JPG or PNG. If your image is PNG, either convert it to JPG or update `/profile.jpg` in `src/App.jsx` to `/profile.png`.

## 4. Personal details to verify before publishing
Open `src/App.jsx` and confirm:
- Replace `YOUR_EMAIL_ADDRESS` in `src/App.jsx` with your actual email address.
- Education and experience wording/dates are accurate.
- Project links point to the intended live demos or repositories.
- Add your resume as `public/Saloni-Vijay-Vargiya-Resume.pdf`, then add a download button if desired.

## 5. Production build
```bash
npm run build
npm run preview
```
The production website is generated in `dist/`.

## 6. Deploy to Vercel
1. Push this project to a new GitHub repository.
2. Sign in to Vercel and import that repository.
3. Framework preset: Vite.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

## Notes
- The contact actions use `mailto:` and open the visitor's email application; there is no backend contact form yet.
- Some project links currently point to your GitHub profile until the exact repository or live demo URL is confirmed.
