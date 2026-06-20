# E-Shop

A modern and responsive e-commerce web application built with React.js, Vite, and Tailwind CSS.

This project provides a fast and smooth shopping experience with a clean UI, reusable components, and responsive design.

## Tech Stack

- React.js
- Vite
- Tailwind CSS
- JavaScript
- npm

---

## Prerequisites

Before running the project, make sure you have:

- Node.js (v18+ recommended)
- npm

Verify installation:

```bash
node -v
npm -v
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project folder:

```bash
cd eshop
```

Install dependencies:

```bash
npm install
```

---

## Run the Project

Start the development server:

```bash
npm run dev
```

After running the command, open:

```text
http://localhost:5173
```

---

## Build for Production

Generate the production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Features

- Responsive design
- Product listing
- Product details page
- Shopping cart
- Component-based architecture
- Fast development experience with Vite

---

## Project Structure

```text
src/
├── assets/
├── components/
├── pages/
├── services/
├── hooks/
├── utils/
├── App.jsx
└── main.jsx
```

---

## Decisions & Tradeoffs

- Used **Vite** for faster development and optimized builds.
- Selected **React.js** for reusable and maintainable UI components.
- Used **Tailwind CSS** to build responsive layouts efficiently.
- Focused on scalability and readability of component structure.

---

## Limitations / Not Finished

- Authentication is not implemented.
- Payment gateway integration is not included.
- Search and filtering can be extended.
- Automated testing is not added yet.

---

## Environment Variables

If required, create a `.env` file:

```env
VITE_API_URL=your_api_url
```

---

## Verification

Verified from a clean clone using:

```bash
git clone <repository-url>
cd eshop
npm install
npm run dev
```

The application should build and run successfully without additional configuration.