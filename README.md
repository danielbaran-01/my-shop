# Trend Tide Store

A modern e-commerce web application built with Next.js, React, and Tailwind CSS. This project demonstrates a stylish, responsive online store with a focus on user experience, product presentation, and clean code architecture.

## Features

- **Next.js 16** with React 19 for fast, SEO-friendly pages
- **TypeScript** for type safety and maintainability
- **Tailwind CSS** for rapid, utility-first styling
- **Custom Components**: Header, Hero Slider, Content Section, Recommended Products, Collections, Testimonials, Services, and Footer
- **Responsive Design**: Mobile-friendly layouts and sliders
- **Image Optimization**: Uses Next.js public folder for assets
- **Modern UI/UX**: Clean, minimal, and engaging interface

## Project Structure

```
my store/
├── app/
│   ├── globals.css         # Global styles (Tailwind + custom)
│   ├── layout.tsx          # Root layout (metadata, HTML structure)
│   └── page.tsx            # Main page (composes all sections)
├── components/
│   ├── Header.tsx
│   ├── HeroSlider.tsx
│   ├── ContentSection.tsx
│   ├── RecommendedProducts.tsx
│   ├── CollectionsSection.tsx
│   ├── Testimonials.tsx
│   ├── ServicesSection.tsx
│   └── Footer.tsx
├── public/
│   └── image/              # All static images (backgrounds, icons, shop, etc.)
├── package.json            # Project metadata and scripts
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.js      # Tailwind CSS config
├── postcss.config.mjs      # PostCSS config
├── next.config.ts          # Next.js config
├── eslint.config.mjs       # ESLint config
└── ...
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the app.

3. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Scripts
- `npm run dev` – Start development server
- `npm run build` – Build for production
- `npm start` – Start production server
- `npm run lint` – Run ESLint

## Customization
- **Images:** Place your images in the `public/image/` directory.
- **Styling:** Edit `app/globals.css` and use Tailwind utility classes.
- **Components:** Modify or extend components in the `components/` folder.

## Dependencies
- [Next.js](https://nextjs.org/) 16
- [React](https://react.dev/) 19
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [ESLint](https://eslint.org/)
- [Autoprefixer](https://github.com/postcss/autoprefixer)
- [tailwindcss-forms-animation](https://www.npmjs.com/package/tailwindcss-forms-animation)

## License

This project is for educational and demonstration purposes.
