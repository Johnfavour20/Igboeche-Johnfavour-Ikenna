# Johnfavour Ikenna's Portfolio

This is a modern, responsive, and visually appealing portfolio website built with React, TypeScript, and Tailwind CSS. It's designed to showcase the hosted projects of Igboeche Johnfavour Ikenna, a skilled developer, in a clean and organized manner.

## Preview

![Portfolio Screenshot](https://i.imgur.com/example.png) 
*(Note: This is a placeholder image. You should replace this with an actual screenshot of your portfolio.)*

## Features

- **Modern Dark Theme:** A sleek and professional dark mode UI that's easy on the eyes.
- **Project Showcase:** A grid layout that elegantly displays each project with its title, description, and relevant tags.
- **Interactive Project Cards:** Hover effects and transitions on project cards for a better user experience.
- **Direct Links:** Each project card includes a direct link to the live, hosted version of the application.
- **Contact Information:** Prominently displayed contact details, including email, phone, GitHub, and LinkedIn, making it easy for visitors to connect.
- **Responsive Design:** Fully responsive layout that looks great on all devices, from mobile phones to desktop monitors.
- **Clean Codebase:** Built with TypeScript for type safety and organized into logical components for easy maintenance and scalability.

## Tech Stack

- **Frontend:** [React](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)

## Project Structure

The project is structured logically to separate concerns and improve maintainability.

```
.
├── App.tsx               # The main application component, contains the layout and structure
├── ProjectCard.tsx       # React component for displaying a single project
├── constants.tsx         # Stores static data like contact info, project details, and SVG icons
├── index.html            # The main HTML file and entry point for the app
├── index.tsx             # The main React entry point that renders the App component
├── metadata.json         # Contains metadata for the application
├── readme.md             # This file
└── types.ts              # TypeScript type definitions (e.g., for the Project interface)
```

## How to Customize for Your Own Use

This portfolio template is designed to be easily customizable.

### 1. Update Contact and Project Information

All personal data, project details, and social links are located in the `constants.tsx` file.

- **Update Contact Info:** Open `constants.tsx` and modify the `contact` object with your name, email, phone, and social media URLs.
- **Update Projects:** Modify the `projects` array. Each object in the array represents a project card. You can add, remove, or edit projects by changing their `title`, `description`, `url`, and `tags`.

```typescript
// in constants.tsx

export const contact = {
  name: "Your Name",
  email: "your.email@example.com",
  phone: "+1 234 567 890",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-profile",
};

export const projects: Project[] = [
  {
    title: "My Awesome Project",
    description: "A short and compelling description of what this project does.",
    url: "https://my-project-live-url.com",
    tags: ["React", "Node.js", "API"],
  },
  // ... add more projects here
];
```

### 2. Change Styling and Theme

The visual theme is primarily controlled by Tailwind CSS utility classes within the component files (`App.tsx`, `ProjectCard.tsx`, etc.) and a few global styles in `index.html`.

- **Colors:** The primary accent color is `lime`. You can search and replace color utilities (e.g., `bg-lime-400`, `text-lime-300`) with your preferred colors from the [Tailwind CSS color palette](https://tailwindcss.com/docs/customizing-colors).
- **Fonts:** The default sans-serif font is used. You can import and apply a custom font (e.g., from Google Fonts) in `index.html`.
- **Layout:** The layout is built with Flexbox and Grid. You can adjust the number of columns in the project grid in `App.tsx` by changing the `grid-cols-*` classes.

## Getting Started Locally

To run this project on your local machine:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    cd your-repo-name
    ```

2.  **Install dependencies:**
    (Assuming you have Node.js and npm installed)
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm start
    ```
    This will open the application in your default web browser, usually at `http://localhost:3000`.

---

&copy; 2024 Igboeche Johnfavour Ikenna. All Rights Reserved.