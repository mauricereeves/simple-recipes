import { config, collection, fields } from '@keystatic/core';
import { MEASUREMENT_UNITS } from './src/types/Recipe';

// In development, edits are written straight to src/content/recipes on disk.
// On the deployed site, edits are committed to GitHub, which triggers a
// Netlify rebuild. See KEYSTATIC.md for the one-time GitHub App setup.
// (`import.meta.env` is optional-chained so scripts can load this outside Vite.)
const useLocalStorage =
  import.meta.env?.DEV && import.meta.env?.PUBLIC_KEYSTATIC_GITHUB !== 'true';

export default config({
  storage: useLocalStorage
    ? { kind: 'local' }
    : { kind: 'github', repo: 'mauricereeves/simple-recipes' },
  ui: {
    brand: { name: 'Simple Recipes' },
  },
  collections: {
    recipes: collection({
      label: 'Recipes',
      path: 'src/content/recipes/*',
      format: { data: 'yaml' },
      slugField: 'title',
      columns: ['title', 'author', 'createdDate'],
      schema: {
        title: fields.slug({
          name: { label: 'Title', validation: { isRequired: true } },
          slug: {
            label: 'URL slug',
            description: 'Becomes the page address: /recipe/<slug>. Avoid changing it after publishing.',
          },
        }),
        author: fields.text({ label: 'Author', validation: { isRequired: true } }),
        tags: fields.array(fields.text({ label: 'Tag', validation: { isRequired: true } }), {
          label: 'Tags',
          itemLabel: (props) => props.value || 'New tag',
        }),
        createdDate: fields.date({
          label: 'Created date',
          defaultValue: { kind: 'today' },
          validation: { isRequired: true },
        }),
        lastUpdatedDate: fields.date({ label: 'Last updated date' }),
        prepTimeMinutes: fields.integer({
          label: 'Prep time (minutes)',
          defaultValue: 0,
          validation: { isRequired: true, min: 0 },
        }),
        cookTimeMinutes: fields.integer({
          label: 'Cook time (minutes)',
          defaultValue: 0,
          validation: { isRequired: true, min: 0 },
        }),
        servings: fields.integer({
          label: 'Servings',
          defaultValue: 4,
          validation: { isRequired: true, min: 1 },
        }),
        ingredients: fields.array(
          fields.object({
            name: fields.text({ label: 'Ingredient', validation: { isRequired: true } }),
            amount: fields.number({
              label: 'Amount',
              description: 'Use decimals for fractions, e.g. 0.5 for ½. Leave empty for "to taste".',
              step: 0.125,
            }),
            unit: fields.select({
              label: 'Unit',
              options: [
                { label: '— none —', value: '' },
                ...MEASUREMENT_UNITS.map((u) => ({ label: u, value: u })),
              ],
              defaultValue: '',
            }),
            notes: fields.text({ label: 'Notes', description: 'e.g. "diced", "softened"' }),
          }),
          {
            label: 'Ingredients',
            itemLabel: (props) => {
              const { name, amount, unit } = props.fields;
              return [amount.value, unit.value, name.value].filter(Boolean).join(' ') || 'New ingredient';
            },
          }
        ),
        prepInstructions: fields.array(
          fields.text({ label: 'Step', multiline: true, validation: { isRequired: true } }),
          { label: 'Prep instructions', itemLabel: (props) => props.value || 'New step' }
        ),
        cookingInstructions: fields.array(
          fields.text({ label: 'Step', multiline: true, validation: { isRequired: true } }),
          { label: 'Cooking instructions', itemLabel: (props) => props.value || 'New step' }
        ),
        additionalNotes: fields.text({ label: 'Additional notes', multiline: true }),
      },
    }),
  },
});
