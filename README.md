# CentiVerse - Digital Payments Ecosystem

This is a modern, responsive landing page for CentiVerse, a fictional Swiss-regulated fintech platform. It is built with Next.js, React, TypeScript, and styled with Tailwind CSS and ShadCN UI components.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (using App Router)
- **UI Library**: [React](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Project Structure

The project follows a standard Next.js App Router structure:

```
.
├── src
│   ├── app
│   │   ├── globals.css     # Global styles and Tailwind directives
│   │   ├── layout.tsx      # Root layout for the application
│   │   └── page.tsx        # Main entry point for the landing page
│   ├── components
│   │   ├── layout          # Layout components (Header, Footer)
│   │   ├── sections        # Components for each section of the landing page
│   │   └── ui              # Reusable UI components from ShadCN
│   └── lib
│       └── utils.ts        # Utility functions
├── public                  # Static assets
├── tailwind.config.ts      # Tailwind CSS configuration
├── next.config.ts          # Next.js configuration
└── package.json            # Project dependencies and scripts
```

## Getting Started

Follow these steps to get the project up and running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or later recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```
    or
    ```bash
    yarn install
    ```

### Running the Development Server

To start the development server, run the following command:

```bash
npm run dev
```
or
```bash
yarn dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result. The application will automatically reload if you change any of the source files.

## Building for Production

To create a production-ready build of the application, run:

```bash
npm run build
```
or
```bash
yarn build
```

This will create an optimized build of your application in the `.next` folder. You can then start the production server with:

```bash
npm run start
```
or
```bash
yarn start
```
