# Celestial CMS - Astrology Content Platform

![App Preview](https://imgix.cosmicjs.com/47f973f0-42cf-11f1-a221-11ee6e4fa60d-autopilot-photo-1539593395743-7da5ee10ff07-1777359345830.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A mystical Next.js application for managing astrology content, powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🌟 Dynamic page rendering with hero images
- 🧩 Reusable content blocks (hero, features, testimonials, CTA)
- 🧭 Multi-location navigation menus
- ⚙️ Site-wide settings and branding
- 📱 Fully responsive cosmic-themed design
- ⚡ Server-side rendering for optimal performance

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69f0598da8e2350086569283&clone_repository=69f05abfa8e23500865692bd)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a headless CMS API backend with pages, reusable content blocks, navigation menus, and site-wide settings.
> 
> User instructions: for Astrology purpose"

### Code Generation Prompt

> Build a Next.js application for a content management system called "My CMS". The content is managed in Cosmic CMS with the following object types: pages, content-blocks, navigation-menus, site-settings. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
> 
> User instructions: for Astrology purpose

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic SDK** - Headless CMS integration
- **React 19** - Latest React features

## Getting Started

### Prerequisites

- Bun or Node.js 18+
- A Cosmic account with a configured bucket

### Installation

1. Clone the repository
2. Install dependencies:
```bash
bun install
```

3. Set up environment variables (already configured for this bucket)

4. Run the development server:
```bash
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all pages
const { objects: pages } = await cosmic.objects
  .find({ type: 'pages' })
  .depth(2)

// Fetch a specific page by slug
const { object: page } = await cosmic.objects
  .findOne({ type: 'pages', slug: 'home' })
  .depth(2)

// Fetch site settings
const { objects: settings } = await cosmic.objects
  .find({ type: 'site-settings' })
```

## Cosmic CMS Integration

This app integrates with four Cosmic object types:

- **Pages**: Main content pages with hero images and content blocks
- **Content Blocks**: Reusable components (hero, features, CTAs)
- **Navigation Menus**: Header and footer navigation
- **Site Settings**: Global branding and configuration

## Deployment Options

Deploy to Vercel, Netlify, or any platform supporting Next.js. Set environment variables:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->