import { getCollection } from 'astro:content';
import type { Recipe } from '../types/Recipe';

// Recipes are stored as YAML files in src/content/recipes/ and edited via
// Keystatic at /keystatic. These helpers load them for the static pages.

// Newest first; recipes created on the same day are ordered by title.
export async function getRecipes(): Promise<Recipe[]> {
  const entries = await getCollection('recipes');
  return entries
    .map((entry) => ({ id: entry.id, ...entry.data }) as Recipe)
    .sort(
      (a, b) =>
        b.createdDate.localeCompare(a.createdDate) || a.title.localeCompare(b.title)
    );
}

export async function getRecipeById(id: string): Promise<Recipe | undefined> {
  return (await getRecipes()).find((recipe) => recipe.id === id);
}

export async function getRecipesByTag(tag: string): Promise<Recipe[]> {
  return (await getRecipes()).filter((recipe) => recipe.tags.includes(tag));
}

export async function getAllTags(): Promise<string[]> {
  const allTags = (await getRecipes()).flatMap((recipe) => recipe.tags);
  return [...new Set(allTags)].sort();
}

export async function getAllAuthors(): Promise<string[]> {
  const allAuthors = (await getRecipes()).map((recipe) => recipe.author);
  return [...new Set(allAuthors)].sort();
}

export async function getRecipesByAuthor(author: string): Promise<Recipe[]> {
  return (await getRecipes()).filter((recipe) => recipe.author === author);
}

export async function getTagsWithCounts(): Promise<Array<{ tag: string; count: number }>> {
  const tagCounts: Record<string, number> = {};

  for (const recipe of await getRecipes()) {
    for (const tag of recipe.tags) {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    }
  }

  return Object.entries(tagCounts)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export async function getTopTags(limit: number = 8): Promise<string[]> {
  return (await getTagsWithCounts()).slice(0, limit).map((item) => item.tag);
}
