export interface Recipe {
  id: string;
  title: string;
  tags: string[];
  author: string;
  createdDate: string;
  lastUpdatedDate?: string;
  ingredients: Ingredient[];
  prepInstructions: string[];
  cookingInstructions: string[];
  additionalNotes?: string;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
}

export interface Ingredient {
  name: string;
  amount?: number;
  unit?: MeasurementUnit;
  notes?: string;
}

// Single source of truth for units: used by the TypeScript type, the
// content schema (src/content.config.ts) and the CMS unit dropdown.
export const MEASUREMENT_UNITS = [
  'cup', 'cups',
  'tbsp', 'tsp',
  'oz', 'lb',
  'g', 'kg',
  'ml', 'l',
  'piece', 'pieces',
  'clove', 'cloves',
  'stalk', 'stalks',
  'inch', 'inches',
  'cm',
  'pinch', 'dash',
  'whole', 'bunch',
  'bag', 'bags',
  'tube', 'tubes',
] as const;

export type MeasurementUnit = (typeof MEASUREMENT_UNITS)[number];

export type UnitSystem = 'metric' | 'imperial';
export type TemperatureUnit = 'celsius' | 'fahrenheit';

export interface UserPreferences {
  unitSystem: UnitSystem;
  temperatureUnit: TemperatureUnit;
}