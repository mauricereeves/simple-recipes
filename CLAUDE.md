# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Simple Recipes is an accessibility-first recipe website built with Astro, TypeScript, and Tailwind CSS. The site focuses on clean, minimal design with no unnecessary bloat - "no frills, just fills!"

## Development Commands

| Command | Action |
|---------|--------|
| `npm run dev` | Start development server at `localhost:4321` |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview production build locally |
| `npm run check:content` | Validate all recipes against the Keystatic schema |

## Architecture

### Core Data Structure
- **Recipe Interface**: Located in `src/types/Recipe.ts` with required fields including author, creation/update dates, and ingredient specifications
- **Recipe Data**: One YAML file per recipe in `src/content/recipes/` (an Astro content collection, schema in `src/content.config.ts`). `src/data/recipes.ts` holds async helpers (`getRecipes`, `getRecipesByTag`, etc.) that load the collection
- **CMS**: Keystatic (`keystatic.config.ts`) provides an editor at `/keystatic`; see `KEYSTATIC.md`
- **Measurement System**: Dual metric/imperial support with conversion utilities in `src/utils/measurements.ts`

### Component Architecture
- **Layout.astro**: Main layout with semantic HTML, accessibility features (skip links, ARIA labels), and navigation
- **RecipeCard.astro**: Recipe preview cards with metadata display (author, dates, tags)  
- **RecipeDetail.astro**: Full recipe view with numbered steps and ingredient lists
- **UnitToggle.astro**: Client-side measurement conversion with localStorage persistence

### Page Structure
- **Index**: Recipe listing with dual filtering (category + author) using TypeScript classes for state management
- **About**: Static content page explaining the site's philosophy
- **Dynamic Routes**: `[id].astro` generates static pages for each recipe using `getStaticPaths()`

### Key Features
- **Accessibility**: Full screen reader support, keyboard navigation, semantic HTML, ARIA labels throughout
- **Measurement Conversion**: Real-time switching between metric/imperial units with fraction formatting
- **Filtering**: Combined category and author filtering with screen reader announcements
- **TypeScript**: Strict typing for all recipe data and component props
- **Static Generation**: All site pages pre-built for optimal performance; the Netlify adapter exists only so the Keystatic editor routes can run on demand

### Data Management
Recipes are YAML files in `src/content/recipes/`, normally edited through Keystatic at `/keystatic` (local in dev, commits to GitHub in production). To add a recipe:
1. Create it in Keystatic, or add `src/content/recipes/<slug>.yaml` by hand (file name = URL slug)
2. Recipe pages auto-generate via dynamic routing; `npm run build` validates every file

When adding a recipe field, update `src/types/Recipe.ts`, `src/content.config.ts` and `keystatic.config.ts` together.

### Styling Approach
Uses Tailwind CSS v4 with focus on:
- Mobile-first responsive design
- High contrast ratios for accessibility
- Consistent spacing and typography
- Minimal color palette (grays, blues, greens)