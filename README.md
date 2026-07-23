# Global News | i18n Portal

A modern, multi-language international news portal built with Next.js 15 and Tailwind CSS. The application supports multiple languages including both Left-to-Right (LTR) and Right-to-Left (RTL) text directions, providing a seamless reading experience for a global audience.

## Features

- **Internationalization (i18n):** Native support for English, Arabic, Urdu, and French using `next-intl`.
- **RTL & LTR Support:** Dynamic layout adjustments for Right-to-Left languages like Arabic and Urdu.
- **Modern Typography:** Carefully selected fonts (Inter, Playfair Display, Noto Sans Arabic, Noto Nastaliq Urdu) for excellent readability across all supported languages.
- **Responsive Design:** Fully responsive UI built with Tailwind CSS, ensuring a great experience on mobile, tablet, and desktop.
- **Categories:** Organized news sections including World, Business, Technology, Sports, and Entertainment.
- **Search Functionality:** Client-side search to quickly find articles.
- **App Router:** Built using the latest Next.js App Router for optimal performance and routing capabilities.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Internationalization:** [next-intl](https://next-intl-docs.vercel.app/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Typography:** Google Fonts (via `next/font`)

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd <your-repo-directory>
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

### Running the Development Server

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for Production

To create an optimized production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

## Deployment

This project is configured for easy deployment on platforms like [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/).

### Vercel Deployment

The easiest way to deploy this Next.js application is to use Vercel, the creators of Next.js.
1. Push your code to a GitHub repository.
2. Import the project into Vercel.
3. Vercel will automatically detect the Next.js framework and configure the build settings.

## Folder Structure

- `app/`: Next.js App Router layout, pages, and API routes.
- `components/`: Reusable React components (Navbar, Footer, ArticleCard, etc.).
- `data/`: Mock data for articles.
- `i18n/`: Internationalization configuration and dictionaries.
- `messages/`: JSON translation files for each supported locale.
- `public/`: Static assets.

## License

This project is licensed under the MIT License.
