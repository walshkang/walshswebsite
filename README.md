# Walsh Kang - Personal Website

A modern, minimalist personal portfolio website featuring an organic design aesthetic, dark/light theme support, and smooth animations.

-----

## 🌟 About

This is my personal website where I share my projects, reading queue, and a bit about myself. Built with modern web technologies and designed with a focus on clean typography, subtle animations, and an organic visual style.

**Live Site**: `[Your Deployed URL]`

-----

## ✨ Features

  - **Organic Blob Design** - Dynamic, amoeba-inspired profile image with custom `border-radius`.
  - **Theme Support** - Full dark/light mode toggle with persistent preferences.
  - **Smooth Animations** - Hover effects including float, glow, shimmer, and tilt animations.
  - **Responsive Layout** - Mobile-first design that works seamlessly across all devices.
  - **Markdown Support** - Write content in Markdown for the queue/reading list.
  - **Project Showcase** - Dedicated page for highlighting technical projects.
  - **Accessible Navigation** - Keyboard-friendly navigation with focus states.

-----

## 🎨 Pages

  - **Home** (`/`) - Hero section with an organic blob profile photo.
  - **Queue** (`/media`) - Curated reading list and media queue rendered from Markdown.
  - **Projects** (`/projects`) - Technical project showcase.
  - **About** (`/about`) - Personal bio and information.

-----

## 🛠️ Tech Stack

### Core

  - **React 18** - UI library
  - **TypeScript** - Type safety
  - **Vite** - Build tool and dev server
  - **React Router v6** - Client-side routing

### Styling

  - **Tailwind CSS** - Utility-first CSS framework
  - **shadcn/ui** - High-quality React component library
  - **Radix UI** - Unstyled, accessible component primitives
  - **next-themes** - Theme management

### Additional Libraries

  - **React Markdown** - Markdown rendering with GFM support
  - **Lucide React** - Icon library
  - **date-fns** - Date utilities
  - **TanStack Query** - Data fetching (if needed)
  - **Supabase** - Backend infrastructure (configured but optional)

-----

## 📁 Project Structure

```
├── public/
│   ├── lovable-uploads/  # Image assets
│   └── ...
├── src/
│   ├── components/
│   │   ├── ui/             # shadcn/ui components
│   │   ├── Navbar.tsx      # Main navigation
│   │   ├── PageLayout.tsx  # Page wrapper component
│   │   └── ThemeToggle.tsx # Dark/light mode toggle
│   ├── content/
│   │   ├── blog/           # Blog posts (markdown)
│   │   └── queue/          # Reading queue (markdown)
│   ├── pages/
│   │   ├── Home.tsx        # Landing page
│   │   ├── Media.tsx       # Queue/reading list
│   │   ├── Projects.tsx    # Project showcase
│   │   ├── About.tsx       # About me page
│   │   └── Blog.tsx        # Blog (currently disabled)
│   ├── App.tsx             # Main app component with routing
│   ├── index.css           # Global styles and animations
│   └── main.tsx            # Application entry point
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

-----

## 🚀 Getting Started

### Prerequisites

  - Node.js 18+ (recommended via [nvm](https://github.com/nvm-sh/nvm))
  - npm, yarn, or pnpm

### Installation

1.  Clone the repository:
    ```bash
    git clone <YOUR_GIT_URL>
    cd <YOUR_PROJECT_NAME>
    ```
2.  Install dependencies:
    ```bash
    # npm
    npm install

    # yarn
    yarn install

    # pnpm
    pnpm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    The site will be available at `http://localhost:8080`.

-----

## 🎯 Custom Animations

The site includes several custom CSS hover effects defined in `src/index.css` that can be applied with Tailwind classes:

  - `hover-glow` - Subtle glow effect
  - `hover-float` - Gentle upward float
  - `hover-tilt` - 3D tilt effect
  - `hover-shimmer` - Shimmer animation
  - `hover-blur-less` - Reduced blur effect
  - `hover-brightness` - Brightness increase

-----

## 🎨 Design System

  - **Typography**:
      - **Primary font**: System font stack for optimal performance.
      - **Font weights**: 400 (normal), 500 (medium).
      - Consistent spacing and line-height.
  - **Colors**:
      - Built-in theme support with CSS variables.
      - Accessible color contrast ratios.
      - Smooth theme transitions.
  - **Spacing**:
      - Consistent spacing scale using Tailwind.
      - Responsive padding and margins.
      - Max-width containers for readability.

-----

## 📝 Content Management

  - **Markdown Files**:
      - **Queue/Reading list**: `src/content/queue/reads.md`
      - **Blog posts**: `src/content/blog/*.md` (currently disabled)
  - **Supported Markdown Features**:
      - GitHub Flavored Markdown (GFM)
      - Tables, task lists, and strikethrough text
      - Syntax highlighting (can be added)
      - Custom link styling
